import fs from "fs";
import path from "path";
import { parse } from "yaml";
import type { Ontology } from "@/lib/types";

const ONTOLOGY_PATH = path.join(process.cwd(), "ontology", "northwind.yaml");

let cachedOntology: Ontology | null = null;
let cachedRawYaml: string | null = null;

/**
 * Reads and parses the northwind.yaml ontology file.
 * Result is cached after first call so subsequent calls skip the parse step.
 */
export function loadOntology(): Ontology {
  if (cachedOntology) {
    return cachedOntology;
  }

  const raw = readRawYaml();
  const parsed = parse(raw) as Ontology;

  if (!parsed.cubes || !parsed.version || !parsed.rules) {
    throw new Error(
      `Ontology file at ${ONTOLOGY_PATH} is missing required fields (cubes, version, or rules).`
    );
  }

  cachedOntology = parsed;
  return cachedOntology;
}

/**
 * Returns the raw YAML string for injection into system prompts.
 * Reads from disk on first call, then serves from cache.
 */
export function getOntologyText(): string {
  return readRawYaml();
}

function readRawYaml(): string {
  if (cachedRawYaml) {
    return cachedRawYaml;
  }

  if (!fs.existsSync(ONTOLOGY_PATH)) {
    throw new Error(`Ontology file not found at ${ONTOLOGY_PATH}`);
  }

  cachedRawYaml = fs.readFileSync(ONTOLOGY_PATH, "utf-8");
  return cachedRawYaml;
}
