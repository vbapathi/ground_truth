import Fuse from "fuse.js";
import { loadOntology } from "@/lib/ontology";
import { query } from "@/lib/db";
import type {
  MetricQuery,
  MetricResult,
  MetricNotFoundError,
  OntologyCube,
  OntologyMeasure,
} from "@/lib/types";

/**
 * Returns all available measure identifiers as "cubeName.measureName" strings.
 */
export function listMetrics(): string[] {
  const ontology = loadOntology();
  const metrics: string[] = [];

  for (const cube of ontology.cubes) {
    for (const measure of cube.measures ?? []) {
      metrics.push(`${cube.name}.${measure.name}`);
    }
  }

  return metrics;
}

/**
 * Look up a measure in the ontology, compile it to SQL, execute against the
 * database, and return the result. Returns MetricNotFoundError with fuzzy
 * suggestions when the requested measure doesn't exist.
 */
export async function queryMetric(
  req: MetricQuery
): Promise<MetricResult | MetricNotFoundError> {
  const ontology = loadOntology();
  const allMetrics = listMetrics();

  // Split "cube.measure" into parts
  const dotIndex = req.measure.indexOf(".");
  if (dotIndex === -1) {
    return buildNotFoundError(req.measure, allMetrics);
  }

  const cubeName = req.measure.slice(0, dotIndex);
  const measureName = req.measure.slice(dotIndex + 1);

  const cube = ontology.cubes.find((c) => c.name === cubeName);
  if (!cube) {
    return buildNotFoundError(req.measure, allMetrics);
  }

  const measure = (cube.measures ?? []).find((m) => m.name === measureName);
  if (!measure) {
    return buildNotFoundError(req.measure, allMetrics);
  }

  const sql = compileSql(cube, measure, req);
  const rows = await query<Record<string, string | number | boolean>>(sql);

  return {
    rows,
    sql,
    measure: req.measure,
  };
}

/**
 * Build a MetricNotFoundError with the 3 nearest measure names via fuzzy match.
 */
function buildNotFoundError(
  requested: string,
  allMetrics: string[]
): MetricNotFoundError {
  const fuse = new Fuse(
    allMetrics.map((m) => ({ name: m })),
    { keys: ["name"], threshold: 0.6 }
  );

  const results = fuse.search(requested, { limit: 3 });
  const nearest = results.map((r) => r.item.name);

  // If fuzzy match returned nothing, just return the first 3 available metrics
  const suggestions = nearest.length > 0 ? nearest : allMetrics.slice(0, 3);

  return {
    type: "metric_not_found",
    requested,
    nearest: suggestions,
  };
}

/**
 * Compile a measure definition + user query into a SQL string.
 *
 * Handles:
 * 1. Table resolution from cube.sql_table
 * 2. Measure expression (COUNT or SUM)
 * 3. Measure-level filters from the YAML
 * 4. User-provided time_range as WHERE clause
 * 5. User-provided dimensions as GROUP BY
 */
function compileSql(
  cube: OntologyCube,
  measure: OntologyMeasure,
  req: MetricQuery
): string {
  const table = cube.sql_table;
  const conditions: string[] = [];

  // Build the measure expression
  const measureExpr = buildMeasureExpr(measure, table);

  // Apply measure-level filters from the ontology YAML
  for (const filter of measure.filters ?? []) {
    const resolved = resolveTemplateVars(filter.sql, table);
    conditions.push(resolved);
  }

  // Apply user-provided time range
  if (req.time_range) {
    const dimSql = resolveTemplateVars(req.time_range.dimension, table);
    conditions.push(`${dimSql} >= '${escapeSqlValue(req.time_range.from)}'`);
    conditions.push(`${dimSql} <= '${escapeSqlValue(req.time_range.to)}'`);
  }

  // Apply user-provided filters
  for (const [col, val] of Object.entries(req.filters ?? {})) {
    const resolvedCol = resolveTemplateVars(col, table);
    conditions.push(`${resolvedCol} = '${escapeSqlValue(val)}'`);
  }

  // Build dimension SELECT + GROUP BY
  const dimensions = req.dimensions ?? [];
  const resolvedDims = dimensions.map((d) => resolveTemplateVars(d, table));

  const selectParts = [
    ...resolvedDims,
    `${measureExpr} AS value`,
  ];

  let sql = `SELECT ${selectParts.join(", ")} FROM ${table}`;

  if (conditions.length > 0) {
    sql += ` WHERE ${conditions.join(" AND ")}`;
  }

  if (resolvedDims.length > 0) {
    sql += ` GROUP BY ${resolvedDims.join(", ")}`;
  }

  return sql;
}

/**
 * Build the aggregate expression for the measure (COUNT vs SUM).
 */
function buildMeasureExpr(measure: OntologyMeasure, table: string): string {
  switch (measure.type) {
    case "count":
      return "COUNT(*)";
    case "sum":
      if (!measure.sql) {
        throw new Error(
          `Measure "${measure.name}" is type "sum" but has no sql expression.`
        );
      }
      return `SUM(${resolveTemplateVars(measure.sql, table)})`;
    case "number":
      if (!measure.sql) {
        throw new Error(
          `Measure "${measure.name}" is type "number" but has no sql expression.`
        );
      }
      return resolveTemplateVars(measure.sql, table);
    default:
      throw new Error(`Unknown measure type: ${measure.type}`);
  }
}

/**
 * Replace {CUBE} with the table name. Strips other template references
 * (e.g. {patients.is_test_account}) down to the column form for simple
 * single-table queries.
 */
function resolveTemplateVars(sql: string, table: string): string {
  let resolved = sql.replace(/\{CUBE\}/g, table);
  // Replace {cube_name.column} with cube_name.column (strip braces)
  resolved = resolved.replace(/\{(\w+\.\w+)\}/g, "$1");
  return resolved.trim();
}

/**
 * Basic SQL value escaping. Strips single quotes to prevent injection.
 * This is a demo-grade safeguard, not production SQL escaping.
 */
function escapeSqlValue(value: string): string {
  return value.replace(/'/g, "''");
}
