import { createHash } from "node:crypto";
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

function files(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory).sort().flatMap(name => {
    const file = path.join(directory, name), stat = lstatSync(file);
    if (stat.isSymbolicLink()) throw new Error(`Unexpected symlink in build inputs/output: ${file}`);
    return stat.isDirectory() ? files(file) : [file];
  });
}
function digest(file) { return createHash("sha256").update(readFileSync(file)).digest("hex"); }
function outputManifest(directory) {
  return files(directory).map(file => [path.relative(directory, file), digest(file)]);
}

export function buildFrontend(root, { run = (command, args) => {
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed (${result.status}).`);
} } = {}) {
  const started = performance.now();
  const cache = path.join(root, ".cache"), receipt = path.join(cache, "frontend-build.json");
  const output = path.join(root, "dist");
  const inputs = [...files(path.join(root, "src")), ...files(path.join(root, "public")),
    ...readdirSync(root).filter(name => /^(?:package\.json|pnpm-lock\.yaml|index\.html|.*config\.[\w.]+|\.env.*)$/.test(name))
      .map(name => path.join(root, name)).filter(file => lstatSync(file).isFile()),
    path.join(root, "scripts/frontend-build.mjs"), path.join(root, "node_modules/.modules.yaml"),
    path.join(root, "node_modules/.pnpm/lock.yaml")];
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key.startsWith("VITE_") || ["NODE_ENV", "BROWSERSLIST_ENV"].includes(key)).sort());
  const fingerprint = createHash("sha256").update(JSON.stringify({ node: process.version, env,
    inputs: inputs.sort().map(file => [path.relative(root, file), existsSync(file) ? digest(file) : null]) })).digest("hex");
  let previous;
  try { previous = JSON.parse(readFileSync(receipt, "utf8")); } catch { /* First build or invalid receipt. */ }
  const manifest = outputManifest(output);
  const hit = previous?.fingerprint === fingerprint && manifest.length > 0
    && JSON.stringify(previous.output) === JSON.stringify(manifest);
  if (!hit) {
    mkdirSync(cache, { recursive: true });
    const lock = path.join(cache, "frontend-build.lock");
    mkdirSync(lock); // Refuse overlapping writers instead of racing over dist.
    try {
      rmSync(receipt, { force: true });
      run("pnpm", ["exec", "tsc", "--noEmit"]);
      run("pnpm", ["exec", "vite", "build"]);
      const generated = outputManifest(output);
      if (!existsSync(path.join(output, "index.html")) || !generated.length) throw new Error("Frontend output is incomplete.");
      writeFileSync(receipt, JSON.stringify({ fingerprint, output: generated }));
    } finally { rmSync(lock, { recursive: true, force: true }); }
  }
  const seconds = (performance.now() - started) / 1000;
  console.log(`[build] frontend ${hit ? "unchanged; verified existing output" : "compiled and typechecked"}: ${seconds.toFixed(3)}s`);
  return { hit, seconds };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { buildFrontend(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
