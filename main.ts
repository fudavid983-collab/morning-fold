import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const line = "I let one arm out to hit snooze. Where's the rest of you going?";
if (!line.trim() || /[\r\n\u2028\u2029]/u.test(line) || Array.from(line).length > 160) {
  throw new Error("The blanket gets one nonblank line of up to 160 characters.");
}

const output = resolve(process.argv[2] ?? "/output");
mkdirSync(output, { recursive: true });
writeFileSync(resolve(output, "entry.txt"), line, "utf8");
