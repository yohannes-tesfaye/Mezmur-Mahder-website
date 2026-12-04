#!/usr/bin/env node
/**
 * Fails when a locale catalog is missing keys that exist in the English
 * source catalog. Run in CI and before production builds.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const locales = ["am", "om", "ti"];

function readMessages(locale) {
  return JSON.parse(readFileSync(join(root, "messages", `${locale}.json`), "utf8"));
}

function flatten(value, prefix = "", out = new Map()) {
  for (const [key, child] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === "object" && !Array.isArray(child)) {
      flatten(child, path, out);
    } else {
      out.set(path, child);
    }
  }
  return out;
}

const english = flatten(readMessages("en"));
const problems = [];

for (const locale of locales) {
  const messages = flatten(readMessages(locale));
  for (const key of english.keys()) {
    if (!messages.has(key)) {
      problems.push(`${locale}: missing "${key}"`);
    } else if (
      typeof messages.get(key) === "string" &&
      messages.get(key).trim().length === 0
    ) {
      problems.push(`${locale}: empty "${key}"`);
    }
  }
}

if (problems.length > 0) {
  console.error(`i18n check failed with ${problems.length} problem(s):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log(
  `i18n check passed: ${locales.length} locales cover all ${english.size} English keys.`
);
