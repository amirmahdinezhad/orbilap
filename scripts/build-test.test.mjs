import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { testBuildPlan, buildTest } from "./build-test.mjs";
import { saveCompilerOutput, restoreCompilerOutput } from "./compiler-output.mjs";

test("packaging restores the exact Cargo product and its freshness timestamp after stripping", t => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "orbilap-compiler-output-"));
  t.after(() => fs.rmSync(folder, { recursive: true, force: true }));
  const binary = path.join(folder, "original");
  fs.writeFileSync(binary, "linked compiler output");
  fs.chmodSync(binary, 0o755);
  fs.utimesSync(binary, new Date(1000000000000), new Date(1000000000000));
  saveCompilerOutput(binary, folder);
  fs.writeFileSync(binary, "stripped package output");
  restoreCompilerOutput(binary, folder);
  assert.equal(fs.readFileSync(binary, "utf8"), "linked compiler output");
  assert.equal(fs.statSync(binary).mtimeMs, 1000000000000);
  assert.equal(fs.statSync(binary).mode & 0o777, 0o755);
});

test("test packaging builds only the host app and omits release/security orchestration", () => {
  assert.throws(() => testBuildPlan("x64"), /Apple Silicon macOS only/);
  assert.throws(() => testBuildPlan("arm64", { version: "1.2.0", lastReleaseVersion: "1.1.0" }), /Version changed/);
  for (const architecture of ["arm64"]) {
    const p = testBuildPlan(architecture);
    assert.ok(p.args.includes("app"));
    assert.ok(!p.args.includes("dmg"));
    assert.equal(JSON.parse(p.args[p.args.indexOf("--config") + 1]).bundle.createUpdaterArtifacts, false);
    assert.ok(p.skipped.includes("security-scans"));
    assert.ok(!p.args.some(x => x.includes("security:check") || x.includes("release:publish")));
  }
});

test("failed packaging preserves previous test delivery and removes temporary app and staging", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "orbilap-test-build-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({ version: "1.1.0" }));
  fs.mkdirSync(path.join(root, "local-test-artifacts"), { recursive: true });
  const zip = path.join(root, "local-test-artifacts/Orbilap-Test-arm64.zip"); fs.writeFileSync(zip, "previous");
  const app = path.join(root, "src-tauri/target/aarch64-apple-darwin/release/bundle/macos/Orbilap.app");
  assert.throws(() => buildTest(root, { architecture: "arm64", run() {
    fs.mkdirSync(app, { recursive: true }); throw new Error("fixture compile failure");
  } }), /fixture compile failure/);
  assert.equal(fs.readFileSync(zip, "utf8"), "previous");
  assert.equal(fs.existsSync(app), false);
  assert.deepEqual(fs.readdirSync(path.dirname(zip)), ["Orbilap-Test-arm64.zip"]);
});
