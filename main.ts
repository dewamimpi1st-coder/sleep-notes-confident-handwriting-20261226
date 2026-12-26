// One-line excuse for dozing off in a meeting: sleep-notes in confident handwriting.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

function excuse(): string {
  const claim = "Sorry, I was taking notes in my sleep";
  const evidence = "that's why my notebook just says 'mmmm'";
  const twist = "in very confident handwriting";
  return `${claim} — ${evidence} ${twist}.`;
}

function assertOneLine(text: string): void {
  const checks: Array<[boolean, string]> = [
    [text.length > 0 && text.length <= 160, "length"],
    [!text.includes("\n"), "line break"],
    [!text.includes("  "), "double space"],
    [text === text.trim(), "outer whitespace"],
    [text.endsWith("."), "final period"],
    [(text.match(/\./g)?.length ?? 0) === 1, "single sentence"],
  ];
  const failed = checks.filter(([ok]) => !ok).map(([, name]) => name);
  if (failed.length > 0) {
    throw new Error(`bad line (${text.length} chars): ${failed.join(", ")}`);
  }
}

const line = excuse();
assertOneLine(line);
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
console.log(line);
console.log(`(${line.length} characters, written to ${target})`);
