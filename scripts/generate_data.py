"""
Generate synthetic data for NorthWind Health Systems demo.

Produces 6 CSV files with deterministic output (seed=42).
Includes deliberate data quality issues for demo purposes:
  - Refunds stored as POSITIVE amounts (not negative)
  - Inconsistent channel names (phone/call/telephone, sms/text)
  - Messy free-text cancellation reasons with typos
  - Test account transactions mixed into production data
"""

import os
import random
import uuid
from datetime import datetime, timedelta

import numpy as np
import pandas as pd
from faker import Faker

# ---------------------------------------------------------------------------
# Seeds — deterministic output
# ---------------------------------------------------------------------------
random.seed(42)
np.random.seed(42)
fake = Faker()
Faker.seed(42)

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "output")
os.makedirs(OUTPUT_DIR, exist_ok=True)

# ---------------------------------------------------------------------------
# Date helpers
# ---------------------------------------------------------------------------
FISCAL_START = datetime(2024, 8, 1)
FISCAL_END = datetime(2026, 7, 31)
FISCAL_DAYS = (FISCAL_END - FISCAL_START).days


def random_date(start: datetime, end: datetime) -> datetime:
    delta = (end - start).days
    return start + timedelta(days=random.randint(0, max(delta, 0)))


def random_date_recent(days_back: int = 30) -> datetime:
    return FISCAL_END - timedelta(days=random.randint(0, days_back))


# ---------------------------------------------------------------------------
# 1. Regions (4 rows)
# ---------------------------------------------------------------------------
def generate_regions() -> pd.DataFrame:
    return pd.DataFrame({
        "region_id": [1, 2, 3, 4],
        "region_name": ["Northeast", "Southeast", "Central", "West"],
        "fiscal_year_start_month": [8, 8, 8, 8],
        "timezone": [
            "America/New_York",
            "America/New_York",
            "America/Chicago",
            "America/Los_Angeles",
        ],
    })


# ---------------------------------------------------------------------------
# 2. Patients (25,000 rows)
# ---------------------------------------------------------------------------
NUM_PATIENTS = 25_000
NUM_TEST_ACCOUNTS = 800

STATUS_WEIGHTS = {
    "active_paying": 0.60,
    "trial": 0.15,
    "former": 0.25,
}

TEST_NOTE_OPTIONS = [
    "TEST account - do not bill",
    "internal QA account",
    "test user - staging",
    "TEST - automated regression",
    "internal test account",
]

NORMAL_NOTE_OPTIONS = [
    "",
    "",
    "",
    "",
    "",
    "Referred by Dr. Smith",
    "Referred by Dr. Patel",
    "Insurance pre-approved",
    "VIP patient",
    "Transferred from legacy system",
]


def generate_patients() -> pd.DataFrame:
    statuses = np.random.choice(
        list(STATUS_WEIGHTS.keys()),
        size=NUM_PATIENTS,
        p=list(STATUS_WEIGHTS.values()),
    )

    test_indices = set(np.random.choice(NUM_PATIENTS, size=NUM_TEST_ACCOUNTS, replace=False))

    rows = []
    for i in range(NUM_PATIENTS):
        is_test = i in test_indices
        status = statuses[i]
        enrollment = random_date(FISCAL_START - timedelta(days=365), FISCAL_END - timedelta(days=30))

        if status == "active_paying":
            last_activity = random_date_recent(days_back=30)
        elif status == "trial":
            last_activity = random_date_recent(days_back=60)
        else:
            last_activity = random_date(enrollment, FISCAL_END - timedelta(days=90))

        note = random.choice(TEST_NOTE_OPTIONS) if is_test else random.choice(NORMAL_NOTE_OPTIONS)

        rows.append({
            "patient_id": str(uuid.uuid4()),
            "first_name": fake.first_name(),
            "last_name": fake.last_name(),
            "region_id": random.randint(1, 4),
            "status": status,
            "enrollment_date": enrollment.strftime("%Y-%m-%d"),
            "last_activity_date": last_activity.strftime("%Y-%m-%d"),
            "is_test_account": is_test,
            "notes": note,
        })

    return pd.DataFrame(rows)


# ---------------------------------------------------------------------------
# 3. Subscriptions (32,000 rows)
# ---------------------------------------------------------------------------
NUM_SUBSCRIPTIONS = 32_000
NUM_LEGACY_FOUNDER = 500

PLAN_TIERS = ["basic", "standard", "premium", "enterprise"]
PLAN_PRICES = {
    "basic": 29,
    "standard": 79,
    "premium": 199,
    "enterprise": 499,
    "legacy_founder": 0,
}
BILLING_CADENCES = ["monthly", "annual", "lifetime"]
BILLING_WEIGHTS = [0.55, 0.35, 0.10]

# Deliberately messy cancellation reasons — typos, inconsistent phrasing
CANCELLATION_REASONS = [
    "too expensive",
    "too expensiv",
    "Too Expensive",
    "price too high",
    "dnt need",
    "don't need it anymore",
    "not using anymore",
    "not using it",
    "switched to competitor",
    "went with competitor",
    "switching to Kaiser",
    "payment failed",
    "card declined repeatedly",
    "fraud detected",
    "duplicate account",
    "moving out of state",
    "doctor recommended different plan",
    "unhappy with service",
    "bad experience with support",
    "found better option",
    "n/a",
    "",
    "na",
]


def generate_subscriptions(patient_ids: list[str]) -> pd.DataFrame:
    rows = []

    # Assign legacy_founder subscriptions to random patients
    legacy_patients = random.sample(patient_ids, NUM_LEGACY_FOUNDER)
    for pid in legacy_patients:
        start = random_date(FISCAL_START - timedelta(days=365), FISCAL_START)
        rows.append({
            "subscription_id": str(uuid.uuid4()),
            "patient_id": pid,
            "plan_tier": "legacy_founder",
            "billing_cadence": "lifetime",
            "start_date": start.strftime("%Y-%m-%d"),
            "cancelled_date": None,
            "cancellation_reason": None,
            "monthly_price_usd": 0,
        })

    remaining = NUM_SUBSCRIPTIONS - len(rows)
    for _ in range(remaining):
        pid = random.choice(patient_ids)
        tier = random.choice(PLAN_TIERS)
        cadence = np.random.choice(BILLING_CADENCES, p=BILLING_WEIGHTS)
        start = random_date(FISCAL_START - timedelta(days=180), FISCAL_END - timedelta(days=30))

        # ~35% of non-legacy subscriptions are cancelled
        is_cancelled = random.random() < 0.35
        cancelled_date = None
        cancel_reason = None
        if is_cancelled:
            cancelled_date = random_date(start + timedelta(days=14), FISCAL_END).strftime("%Y-%m-%d")
            cancel_reason = random.choice(CANCELLATION_REASONS)

        rows.append({
            "subscription_id": str(uuid.uuid4()),
            "patient_id": pid,
            "plan_tier": tier,
            "billing_cadence": cadence,
            "start_date": start.strftime("%Y-%m-%d"),
            "cancelled_date": cancelled_date,
            "cancellation_reason": cancel_reason,
            "monthly_price_usd": PLAN_PRICES[tier],
        })

    return pd.DataFrame(rows)


# ---------------------------------------------------------------------------
# 4. Transactions (145,000 rows)
# ---------------------------------------------------------------------------
NUM_TRANSACTIONS = 145_000

TRANSACTION_STATUSES = ["succeeded", "failed", "refunded", "chargeback"]
TRANSACTION_STATUS_WEIGHTS = [0.915, 0.05, 0.03, 0.005]

TRANSACTION_TYPES = ["subscription", "setup_fee", "addon"]
TRANSACTION_TYPE_WEIGHTS = [0.75, 0.10, 0.15]

PROCESSOR_CODES_SUCCEEDED = ["00", "10", "08"]
PROCESSOR_CODES_FAILED = ["05", "14", "51", "54", "61"]


def generate_transactions(
    patient_ids: list[str],
    subscription_df: pd.DataFrame,
    test_patient_ids: set[str],
) -> pd.DataFrame:
    sub_ids = subscription_df["subscription_id"].tolist()
    patient_to_subs = subscription_df.groupby("patient_id")["subscription_id"].apply(list).to_dict()

    rows = []
    for _ in range(NUM_TRANSACTIONS):
        pid = random.choice(patient_ids)
        subs_for_patient = patient_to_subs.get(pid)
        sid = random.choice(subs_for_patient) if subs_for_patient else random.choice(sub_ids)

        status = np.random.choice(TRANSACTION_STATUSES, p=TRANSACTION_STATUS_WEIGHTS)

        # DELIBERATE QUALITY ISSUE: refunds stored as POSITIVE amounts with type='refund'
        if status == "refunded":
            txn_type = "refund"
        else:
            txn_type = np.random.choice(TRANSACTION_TYPES, p=TRANSACTION_TYPE_WEIGHTS)

        if txn_type == "subscription":
            amount = random.choice([29, 79, 199, 499])
        elif txn_type == "setup_fee":
            amount = random.choice([49, 99, 149])
        elif txn_type == "addon":
            amount = random.choice([9.99, 19.99, 29.99, 49.99])
        else:  # refund — POSITIVE amount
            amount = random.choice([29, 79, 199, 499])

        if status in ("succeeded", "refunded"):
            proc_code = random.choice(PROCESSOR_CODES_SUCCEEDED)
        elif status == "chargeback":
            proc_code = "CB"
        else:
            proc_code = random.choice(PROCESSOR_CODES_FAILED)

        txn_date = random_date(FISCAL_START, FISCAL_END)

        rows.append({
            "transaction_id": str(uuid.uuid4()),
            "patient_id": pid,
            "subscription_id": sid,
            "amount_usd": round(amount, 2),
            "transaction_date": txn_date.strftime("%Y-%m-%d"),
            "status": status,
            "type": txn_type,
            "processor_response_code": proc_code,
        })

    return pd.DataFrame(rows)


# ---------------------------------------------------------------------------
# 5. Providers (850 rows)
# ---------------------------------------------------------------------------
NUM_PROVIDERS = 850

SPECIALTIES = [
    "Primary Care",
    "Cardiology",
    "Orthopedics",
    "Dermatology",
    "Pediatrics",
    "Oncology",
    "Neurology",
    "Psychiatry",
    "Radiology",
    "Emergency Medicine",
    "Endocrinology",
    "Gastroenterology",
]

NETWORK_STATUSES = ["in_network", "out_of_network", "pending"]
NETWORK_WEIGHTS = [0.70, 0.20, 0.10]


def generate_providers() -> pd.DataFrame:
    rows = []
    for _ in range(NUM_PROVIDERS):
        contracted = random_date(datetime(2018, 1, 1), FISCAL_END)
        rows.append({
            "provider_id": str(uuid.uuid4()),
            "provider_name": f"Dr. {fake.last_name()}",
            "region_id": random.randint(1, 4),
            "specialty": random.choice(SPECIALTIES),
            "network_status": np.random.choice(NETWORK_STATUSES, p=NETWORK_WEIGHTS),
            "contracted_since": contracted.strftime("%Y-%m-%d"),
        })
    return pd.DataFrame(rows)


# ---------------------------------------------------------------------------
# 6. Outreach Events (68,000 rows)
# ---------------------------------------------------------------------------
NUM_OUTREACH = 68_000

# DELIBERATE QUALITY ISSUE: inconsistent channel names
CHANNELS = ["phone", "call", "telephone", "sms", "text", "email", "push", "chat"]
CHANNEL_WEIGHTS = [0.10, 0.10, 0.10, 0.10, 0.10, 0.25, 0.15, 0.10]

OUTCOMES = ["no_answer", "engaged", "converted", "opted_out"]
OUTCOME_WEIGHTS = [0.35, 0.35, 0.20, 0.10]


def generate_outreach(patient_ids: list[str]) -> pd.DataFrame:
    rows = []
    for _ in range(NUM_OUTREACH):
        rows.append({
            "event_id": str(uuid.uuid4()),
            "patient_id": random.choice(patient_ids),
            "channel": np.random.choice(CHANNELS, p=CHANNEL_WEIGHTS),
            "event_date": random_date(FISCAL_START, FISCAL_END).strftime("%Y-%m-%d"),
            "outcome": np.random.choice(OUTCOMES, p=OUTCOME_WEIGHTS),
            "campaign_id": f"CAMP-{random.randint(1, 50):03d}",
        })
    return pd.DataFrame(rows)


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main() -> None:
    print("Generating NorthWind Health Systems demo data...\n")

    # 1. Regions
    regions_df = generate_regions()
    regions_df.to_csv(os.path.join(OUTPUT_DIR, "regions.csv"), index=False)
    print(f"regions.csv: {len(regions_df):,} rows")

    # 2. Patients
    patients_df = generate_patients()
    patients_df.to_csv(os.path.join(OUTPUT_DIR, "patients.csv"), index=False)
    patient_ids = patients_df["patient_id"].tolist()
    test_patient_ids = set(patients_df[patients_df["is_test_account"]]["patient_id"])
    print(f"patients.csv: {len(patients_df):,} rows")

    # 3. Subscriptions
    subs_df = generate_subscriptions(patient_ids)
    subs_df.to_csv(os.path.join(OUTPUT_DIR, "subscriptions.csv"), index=False)
    print(f"subscriptions.csv: {len(subs_df):,} rows")

    # 4. Transactions
    txns_df = generate_transactions(patient_ids, subs_df, test_patient_ids)
    txns_df.to_csv(os.path.join(OUTPUT_DIR, "transactions.csv"), index=False)
    print(f"transactions.csv: {len(txns_df):,} rows")

    # 5. Providers
    providers_df = generate_providers()
    providers_df.to_csv(os.path.join(OUTPUT_DIR, "providers.csv"), index=False)
    print(f"providers.csv: {len(providers_df):,} rows")

    # 6. Outreach Events
    outreach_df = generate_outreach(patient_ids)
    outreach_df.to_csv(os.path.join(OUTPUT_DIR, "outreach_events.csv"), index=False)
    print(f"outreach_events.csv: {len(outreach_df):,} rows")

    # --- Summary ---
    print("\n--- Distribution Summary ---\n")

    # Patient status
    status_counts = patients_df["status"].value_counts()
    print("Patient status:")
    for s, c in status_counts.items():
        print(f"  {s}: {c:,} ({c / len(patients_df) * 100:.1f}%)")
    print(f"  test accounts: {len(test_patient_ids):,}")

    # Subscription tiers
    tier_counts = subs_df["plan_tier"].value_counts()
    print("\nSubscription tiers:")
    for t, c in tier_counts.items():
        print(f"  {t}: {c:,}")

    # Cancelled subscriptions
    cancelled = subs_df["cancelled_date"].notna().sum()
    print(f"\nCancelled subscriptions: {cancelled:,} / {len(subs_df):,}")

    # Transaction status
    txn_status = txns_df["status"].value_counts()
    print("\nTransaction status:")
    for s, c in txn_status.items():
        print(f"  {s}: {c:,} ({c / len(txns_df) * 100:.1f}%)")

    # Refund amount issue
    refund_rows = txns_df[txns_df["type"] == "refund"]
    print(f"\nRefunds (positive amounts): {len(refund_rows):,} rows, "
          f"all positive: {(refund_rows['amount_usd'] > 0).all()}")

    # Channel distribution
    channel_counts = outreach_df["channel"].value_counts()
    print("\nOutreach channels:")
    for ch, c in channel_counts.items():
        print(f"  {ch}: {c:,}")

    # Provider network status
    net_counts = providers_df["network_status"].value_counts()
    print("\nProvider network status:")
    for ns, c in net_counts.items():
        print(f"  {ns}: {c:,}")

    print(f"\nAll files written to: {os.path.abspath(OUTPUT_DIR)}")


if __name__ == "__main__":
    main()
