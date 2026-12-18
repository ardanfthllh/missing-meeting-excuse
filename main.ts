import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, I saw the reminder, nodded at it like a colleague, and somehow considered that attending.";

function fail(message: string): never {
  throw new Error(message);
}

function validateEntry(entry: string): void {
  const codePoints = [...entry];

  if (codePoints.length < 1 || codePoints.length > 150) {
    fail(`Entry must be 1-150 code points; got ${codePoints.length}.`);
  }

  if (entry.trim().length === 0) {
    fail("Entry must contain actual text, not whitespace only.");
  }

  if (entry !== entry.trim()) {
    fail("Entry must not start or end with whitespace.");
  }

  if (/[\r\n]/.test(entry)) {
    fail("Entry must not contain a line break.");
  }

  const words = entry.trim().split(/\s+/).filter(Boolean);
  if (words.length > 20) {
    fail(`Entry must be at most 20 words; got ${words.length}.`);
  }

  const terminalMarks = entry.match(/[.!?]/g) ?? [];
  if (terminalMarks.length !== 1 || !/[.!?]$/.test(entry)) {
    fail("Entry must have exactly one sentence-ending mark, at the end.");
  }
}

validateEntry(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
