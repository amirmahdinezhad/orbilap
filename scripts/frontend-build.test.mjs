import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { buildFrontend } from "./frontend-build.mjs";

test("reuse frontend only with unchanged inputs, environment and verified output", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "orbilap-frontend-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "src")); fs.writeFileSync(path.join(root, "src/app.ts"), "first");
  let builds = 0;
  const run = (command, args) => {
    if (args.includes("vite")) {
      builds++;
      fs.mkdirSync(path.join(root, "dist"), { recursive: true });
      fs.writeFileSync(path.join(root, "dist/index.html"), "generated");
    }
  };
  assert.equal(buildFrontend(root, { run }).hit, false);
  assert.equal(buildFrontend(root, { run }).hit, true);
  assert.equal(builds, 1);
  fs.writeFileSync(path.join(root, "src/app.ts"), "changed");
  assert.equal(buildFrontend(root, { run }).hit, false);
  fs.writeFileSync(path.join(root, "dist/index.html"), "tampered");
  assert.equal(buildFrontend(root, { run }).hit, false);
  fs.rmSync(path.join(root, "dist"), { recursive: true });
  assert.equal(buildFrontend(root, { run }).hit, false);
  const prior = process.env.VITE_ORBILAP_BUILD_FIXTURE;
  t.after(() => { if (prior === undefined) delete process.env.VITE_ORBILAP_BUILD_FIXTURE; else process.env.VITE_ORBILAP_BUILD_FIXTURE = prior; });
  process.env.VITE_ORBILAP_BUILD_FIXTURE = "changed";
  assert.equal(buildFrontend(root, { run }).hit, false);
  assert.equal(builds, 5);
  assert.throws(() => {
    fs.writeFileSync(path.join(root, "src/app.ts"), "failure");
    buildFrontend(root, { run() { throw new Error("compiler failed"); } });
  }, /compiler failed/);
  assert.equal(fs.existsSync(path.join(root, ".cache/frontend-build.json")), false);
  assert.equal(fs.existsSync(path.join(root, ".cache/frontend-build.lock")), false);
});
