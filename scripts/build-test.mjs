import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { restoreCompilerOutput } from "./compiler-output.mjs";

export function testBuildPlan(architecture = process.arch, { version, lastReleaseVersion } = {}) {
  if (architecture !== "arm64") throw new Error("Local test packaging supports Apple Silicon macOS only.");
  if (version && lastReleaseVersion && version !== lastReleaseVersion)
    throw new Error("Version changed: use the full new-version release workflow instead of local test packaging.");
  const target = "aarch64-apple-darwin";
  return { target, args: ["exec", "tauri", "build", "--ci", "--target", target, "--bundles", "app",
    "--config", JSON.stringify({ bundle: { createUpdaterArtifacts: false } }), "--", "--locked"],
    skipped: ["security-scans", "full-unit-and-integration-suites", "other-architecture", "DMG-layout", "updater-publication"] };
}

export function buildTest(root, { architecture = process.arch, run = (command, args, options = {}) => {
  const result = spawnSync(command, args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed: ${result.stderr || result.stdout}`);
  if (result.stderr) process.stderr.write(result.stderr);
  return result.stdout;
} } = {}) {
  const version = JSON.parse(readFileSync(path.join(root, "package.json"))).version;
  const feed = path.join(root, "release-artifacts/latest.json");
  const lastReleaseVersion = existsSync(feed) ? JSON.parse(readFileSync(feed)).version : undefined;
  const plan = testBuildPlan(architecture, { version, lastReleaseVersion }), started = performance.now();
  const output = path.join(root, "local-test-artifacts"); mkdirSync(output, { recursive: true });
  const lock = path.join(output, ".packaging-lock"); mkdirSync(lock);
  const stage = mkdtempSync(path.join(output, ".build-"));
  const app = path.join(root, "src-tauri/target", plan.target, "release/bundle/macos/Orbilap.app");
  const compilerBinary = path.join(root, "src-tauri/target", plan.target, "release/orbilap");
  try {
    console.log("Local test: compile/typecheck and package-integrity checks; release suites deferred.");
    run("pnpm", plan.args, { env: { ...process.env, ORBILAP_TEST_COMPILER_BACKUP: stage } });
    run("/usr/bin/codesign", ["--verify", "--deep", "--strict", app]);
    const binary = path.join(app, "Contents/MacOS/orbilap");
    const arch = run("/usr/bin/lipo", ["-archs", binary]).trim();
    if (arch !== "arm64") throw new Error("Unexpected executable architecture.");
    const expected = JSON.parse(readFileSync(path.join(root, "package.json"))).version;
    const version = run("/usr/bin/plutil", ["-extract", "CFBundleShortVersionString", "raw", "-o", "-", path.join(app, "Contents/Info.plist")]).trim();
    if (version !== expected) throw new Error("Packaged app version does not match the source.");
    const name = `Orbilap-Test-${architecture}.zip`, zip = path.join(stage, name);
    run("/usr/bin/ditto", ["-c", "-k", "--sequesterRsrc", "--keepParent", app, zip]);
    const entries = run("/usr/bin/unzip", ["-Z1", zip]);
    if (!entries.includes("Orbilap.app/Contents/MacOS/orbilap")) throw new Error("Test archive is incomplete.");
    const report = { purpose: "local-test", version, architecture, seconds: (performance.now() - started) / 1000,
      binaryBytes: statSync(binary).size, archiveBytes: statSync(zip).size,
      sha256: createHash("sha256").update(readFileSync(zip)).digest("hex"), skipped: plan.skipped,
      checks: ["compile-and-typecheck", "strict-signature", "architecture", "version", "archive-contents"], published: false };
    // Replace the previous test archive only after the new archive passes its checks.
    renameSync(zip, path.join(output, name));
    writeFileSync(path.join(output, "verification.json"), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report));
    return report;
  } finally {
    try { restoreCompilerOutput(compilerBinary, stage); }
    finally {
      rmSync(stage, { recursive: true, force: true });
      rmSync(lock, { recursive: true, force: true });
      // The app is a packaging copy; preserve compiler products and the previous verified ZIP.
      if (existsSync(app)) rmSync(app, { recursive: true, force: true });
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.platform !== "darwin") throw new Error("Local test packaging requires macOS.");
    buildTest(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
