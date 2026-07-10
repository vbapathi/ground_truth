"""
Loads generated CSV files into PostgreSQL (local Docker or Neon).
Usage: python3 scripts/load_db.py [--database-url <url>]
Defaults to DATABASE_URL env var or localhost Docker Postgres.
"""

import os
import sys
import csv
import argparse
import psycopg2

DEFAULT_URL = "postgresql://postgres:postgres@localhost:5432/groundtruth"

SCHEMA_SQL = """
DROP TABLE IF EXISTS outreach_events CASCADE;
DROP TABLE IF EXISTS transactions CASCADE;
DROP TABLE IF EXISTS subscriptions CASCADE;
DROP TABLE IF EXISTS providers CASCADE;
DROP TABLE IF EXISTS patients CASCADE;
DROP TABLE IF EXISTS regions CASCADE;

CREATE TABLE regions (
    region_id INT PRIMARY KEY,
    region_name TEXT NOT NULL,
    fiscal_year_start_month INT NOT NULL,
    timezone TEXT NOT NULL
);

CREATE TABLE patients (
    patient_id TEXT PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    region_id INT NOT NULL REFERENCES regions(region_id),
    status TEXT NOT NULL,
    enrollment_date DATE NOT NULL,
    last_activity_date DATE,
    is_test_account BOOLEAN NOT NULL DEFAULT FALSE,
    notes TEXT
);

CREATE TABLE subscriptions (
    subscription_id TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL REFERENCES patients(patient_id),
    plan_tier TEXT NOT NULL,
    billing_cadence TEXT NOT NULL,
    start_date DATE NOT NULL,
    cancelled_date DATE,
    cancellation_reason TEXT,
    monthly_price_usd NUMERIC(10,2) NOT NULL
);

CREATE TABLE transactions (
    transaction_id TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL REFERENCES patients(patient_id),
    subscription_id TEXT NOT NULL REFERENCES subscriptions(subscription_id),
    amount_usd NUMERIC(10,2) NOT NULL,
    transaction_date DATE NOT NULL,
    status TEXT NOT NULL,
    type TEXT NOT NULL,
    processor_response_code TEXT
);

CREATE TABLE providers (
    provider_id TEXT PRIMARY KEY,
    provider_name TEXT NOT NULL,
    region_id INT NOT NULL REFERENCES regions(region_id),
    specialty TEXT NOT NULL,
    network_status TEXT NOT NULL,
    contracted_since DATE NOT NULL
);

CREATE TABLE outreach_events (
    event_id TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL REFERENCES patients(patient_id),
    channel TEXT NOT NULL,
    event_date DATE NOT NULL,
    outcome TEXT NOT NULL,
    campaign_id TEXT
);

CREATE INDEX idx_patients_status ON patients(status);
CREATE INDEX idx_patients_region ON patients(region_id);
CREATE INDEX idx_patients_activity ON patients(last_activity_date);
CREATE INDEX idx_subscriptions_patient ON subscriptions(patient_id);
CREATE INDEX idx_subscriptions_tier ON subscriptions(plan_tier);
CREATE INDEX idx_subscriptions_cancelled ON subscriptions(cancelled_date);
CREATE INDEX idx_transactions_patient ON transactions(patient_id);
CREATE INDEX idx_transactions_date ON transactions(transaction_date);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_outreach_patient ON outreach_events(patient_id);
CREATE INDEX idx_outreach_channel ON outreach_events(channel);
"""

TABLES_IN_ORDER = [
    "regions",
    "patients",
    "subscriptions",
    "transactions",
    "providers",
    "outreach_events",
]


def load_csv(cursor, table_name: str, csv_path: str) -> int:
    # COPY FROM STDIN is the fastest way to bulk-load into Postgres —
    # a single streamed statement vs. one round-trip per row.
    with open(csv_path, "r") as f:
        copy_sql = (
            f"COPY {table_name} FROM STDIN WITH ("
            "FORMAT CSV, HEADER TRUE, NULL '')"
        )
        cursor.copy_expert(copy_sql, f)

    with open(csv_path, "r") as f:
        row_count = sum(1 for _ in f) - 1
    return row_count


def main():
    parser = argparse.ArgumentParser(description="Load NorthWind data into PostgreSQL")
    parser.add_argument("--database-url", default=os.environ.get("DATABASE_URL", DEFAULT_URL))
    parser.add_argument("--csv-dir", default="scripts/output")
    args = parser.parse_args()

    print("Connecting...", flush=True)
    conn = psycopg2.connect(args.database_url)
    conn.autocommit = False
    cur = conn.cursor()

    print("Creating schema...", flush=True)
    cur.execute(SCHEMA_SQL)
    conn.commit()

    for table in TABLES_IN_ORDER:
        csv_path = os.path.join(args.csv_dir, f"{table}.csv")
        if not os.path.exists(csv_path):
            print(f"  SKIP {table} — {csv_path} not found", flush=True)
            continue
        print(f"  loading {table}...", flush=True)
        count = load_csv(cur, table, csv_path)
        conn.commit()
        print(f"  {table}: {count:,} rows loaded", flush=True)

    print("\nVerifying counts...", flush=True)
    for table in TABLES_IN_ORDER:
        cur.execute(f"SELECT COUNT(*) FROM {table}")
        count = cur.fetchone()[0]
        print(f"  {table}: {count:,}", flush=True)

    cur.close()
    conn.close()
    print("\nDone.", flush=True)


if __name__ == "__main__":
    main()
