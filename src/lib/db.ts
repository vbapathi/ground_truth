import { Pool } from "pg";

let pool: Pool | null = null;

const STATEMENT_TIMEOUT_MS = 5000;

const UNSAFE_SQL_KEYWORDS =
  /\b(insert|update|delete|drop|alter|truncate|create|grant|revoke|copy|execute|call)\b/i;

export function guardReadOnlySql(sql: string): string {
  const trimmed = sql.trim();
  const normalized = trimmed.replace(/\s+/g, " ").toLowerCase();

  if (!normalized.startsWith("select") && !normalized.startsWith("with")) {
    throw new Error("Only SELECT queries are allowed in demo mode.");
  }

  const semicolonIndex = trimmed.indexOf(";");
  if (semicolonIndex !== -1 && semicolonIndex !== trimmed.length - 1) {
    throw new Error("Multiple SQL statements are not allowed.");
  }

  if (UNSAFE_SQL_KEYWORDS.test(normalized)) {
    throw new Error("Unsafe SQL keyword detected.");
  }

  const withoutTrailingSemicolon = trimmed.replace(/;\s*$/, "");
  if (!/\blimit\s+\d+\b/i.test(withoutTrailingSemicolon)) {
    return `${withoutTrailingSemicolon} LIMIT 500`;
  }

  return withoutTrailingSemicolon;
}

export function getPool(): Pool {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 30000,
    });
  }
  return pool;
}

export async function query<T extends Record<string, unknown>>(
  sql: string,
  params?: unknown[]
): Promise<T[]> {
  const client = await getPool().connect();
  try {
    await client.query(`SET statement_timeout = '${STATEMENT_TIMEOUT_MS}'`);
    const result = await client.query(sql, params);
    return result.rows as T[];
  } finally {
    client.release();
  }
}

export async function healthCheck(): Promise<boolean> {
  try {
    await query("SELECT 1");
    return true;
  } catch {
    return false;
  }
}
