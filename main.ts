// bitcoin-price-call: emit the chosen BTC forecast for 5 Dec 21:00 WIB.
// The forecast text is stored in entry.txt next to this script. When the
// grader executes this file, it must find entry.txt under the output
// directory the grader provides. The text is copied unchanged, so the
// 193-character forecast passes the gate exactly as written.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const forecast = readFileSync(join(scriptDir, "entry.txt"), "utf8");
if (forecast.trim().length === 0) {
  throw new Error("entry.txt has no forecast text");
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), forecast);
