// One-line excuse for dozing off in a meeting: sleep-notes in confident handwriting.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

function excuse(): string {
  const claim = "Sorry, I was taking notes in my sleep";
  const evidence = "that's why my notebook just says 'mmmm'";
  const twist = "in very confident handwriting";
  return `${claim} — ${evidence} ${twist}.`;
}

const line = excuse();
if (line.includes("\n") || line.includes("  ") || !line.endsWith(".") || line.length > 160) {
  throw new Error(`bad line: ${line.length} chars`);
}
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
console.log(line);
console.log(`(${line.length} characters, written to ${target})`);
