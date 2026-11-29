import { chmodSync, copyFileSync, existsSync, readFileSync, statSync, utimesSync, writeFileSync } from "node:fs";
import path from "node:path";

// Bundling strips a copy for delivery; keep Cargo's exact linked output and timestamp for the next build.
export function saveCompilerOutput(binary, folder) {
  const stat = statSync(binary);
  copyFileSync(binary, path.join(folder, "compiler-binary"));
  writeFileSync(path.join(folder, "compiler-binary.json"), JSON.stringify({ mode: stat.mode, atimeMs: stat.atimeMs, mtimeMs: stat.mtimeMs }));
}
export function restoreCompilerOutput(binary, folder) {
  const backup = path.join(folder, "compiler-binary");
  if (!existsSync(backup)) return;
  const stat = JSON.parse(readFileSync(path.join(folder, "compiler-binary.json")));
  copyFileSync(backup, binary);
  chmodSync(binary, stat.mode);
  utimesSync(binary, new Date(stat.atimeMs), new Date(stat.mtimeMs));
}
