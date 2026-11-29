import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { saveCompilerOutput } from "./compiler-output.mjs";

const target = process.env.TAURI_ENV_TARGET_TRIPLE;
if (process.platform === "darwin" && target === "aarch64-apple-darwin"
    && process.env.TAURI_ENV_DEBUG !== "true") {
  const root = fileURLToPath(new URL("../src-tauri/", import.meta.url));
  const metadata = JSON.parse(execFileSync(
    "cargo", ["metadata", "--locked", "--offline", "--no-deps", "--format-version", "1"],
    { cwd: root, encoding: "utf8" },
  ));
  const binary = path.join(metadata.target_directory, target, "release", "orbilap");
  if (process.env.ORBILAP_TEST_COMPILER_BACKUP) saveCompilerOutput(binary, process.env.ORBILAP_TEST_COMPILER_BACKUP);
  execFileSync("xcrun", ["strip", "-x", binary], { stdio: "inherit" });
}
