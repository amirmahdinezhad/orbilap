# Orbilap — agent rules

## Design and motion

- For UI, UX copy, dialogs, or interaction changes, first read the current
  system at the top of [docs/DESIGN.md](docs/DESIGN.md). The home panel is the
  reference. Start from the closest existing surface and reuse shared components,
  variants, icons and theme tokens. Avoid local overrides of shared control
  typography, shape, size and interaction states. Define any new pattern in the
  shared system and document it in DESIGN.md.
- Apply Emil's `emil-design-eng` to each changed surface, then `animate` to
  interactions that need motion. Check every state against the home panel at
  tray width in both themes, including keyboard focus, reduced motion and
  pointer behavior.
- All icon-only buttons throughout the project must be fully circular, never
  rounded squares. Use equal width and height, `border-radius: 50%`, and the
  shared Button icon sizes. Apply this to every surface and state, including
  dialogs, sorting, notifications and hover/press layers. Preserve accessible
  names, focus, disabled/busy behavior and existing pointer/reduced-motion rules.
- Put every action and its opposing action (Save/Cancel, Remove/Cancel,
  Confirm/Cancel, Open sign-in/Cancel sign-in, Discard/Keep editing) beside
  each other in one horizontal row, including at tray width. Use the shared
  `action-row` layout with equal-height controls and matching shape and type.
  Put the safe/cancel choice first and the primary/destructive action second
  in reading order. Allow labels to wrap inside their buttons, never stack
  the pair. Keep contextual help below the row so expanding it cannot separate
  the choices. Cancellation uses a neutral secondary button; reserve red for
  destructive actions. Keep safe initial focus, busy locks and keyboard behavior.

## Security and account data

- Owner decision, 2026-12-11: automatically remove a saved ChatGPT account when
  its provider-confirmed unpaid grace deadline has passed. Persist billing
  evidence privately, bound to subject and account identity, so restarting or
  failing authentication cannot resurrect it. Reuse the existing account cleanup
  to remove credentials and workspace references. A regular billing date or an
  expired sign-in alone still does not authorize removal; confirmed payment
  resolution before cleanup cancels grace-based expiry.
  For a legacy account the owner explicitly identifies as expired, an owner-only
  `owner-expired.json` removal request in that account home may authorize the
  existing cleanup without inventing missing provider evidence. Validate its
  version/reason and subject/account identity; never match accounts by name in
  runtime policy. Keep it outside source/build artifacts; cleanup removes it
  with the account home. Record each explicit owner authorization privately.

- For security or account-data changes, run `pnpm run test:security`,
  `pnpm run security:check`, and the locked Rust suite. Review the applicable
  attack surfaces in [docs/SECURITY.md](docs/SECURITY.md) and report what passed,
  any findings, and any flows that could not be verified.
- Use disposable accounts or synthetic credentials for security tests. Keep
  provider tokens, cookies, keys and account exports out of logs, scanner
  output, fixtures, screenshots and build artifacts. Keep saved credentials
  private from the first write and redact provider failures before exposing
  them to the webview. Scope credential-bearing requests to trusted endpoints.

## Cleanup and bundle size

- Regularly remove superseded local build outputs, caches, QA exports and
  redundant documentation, including Markdown drafts. Check references and
  provenance first. Preserve account files, signing material, active work,
  required documentation and release notes and security evidence.
- Measure production bundle changes against a comparable build. Remove unused
  code, dependencies and duplicate assets where measurements justify it.
  Preserve provider behavior, accessibility, updater verification and the supported Apple Silicon architecture.

## Release workflow

- Read `docs/RELEASING.md` when preparing, building or publishing a release.
- Before the next packaged build after 1.0.1, recheck CVE-2026-112366
  (`picomatch`) and apply any available fix before building. Follow the
  verification steps in `docs/RELEASING.md`.
- Before every release, complete [docs/SECURITY.md](docs/SECURITY.md), run
  `pnpm run security:check` against the exact candidate source and lockfiles,
  and record the results and unresolved findings in
  `docs/releases/<version>.security.md`. Recheck after changes to the candidate.
  Security failures or unavailable checks block release approval until resolved
  or explicitly accepted by the owner with the finding and reason recorded.
  Report tested scope and limitations. Passing tests do not prove absence of bugs.
- `release:check` requires this version's security report. The approved
  `release:publish` path reruns `security:check` before contacting GitHub.
  Resolve a failed gate and rerun publication through that path.
- Keep the app and manifests at 1.0.0 until the owner explicitly asks
  for a version bump. Maintain English notes in `docs/releases/<version>.md`
  and synchronize the app versions when a bump is authorized.
- Present the tested changes, proposed version and release notes for the user's
  approval. A successful local test is not permission to publish. Wait for
  explicit approval for that particular release before pushing its tag or
  publishing it. An explicit request to publish a named version is approval for
  that version only, not for later releases.
- After approval, push the reviewed commit and `v<version>` tag to
  `amirmahdinezhad/orbilap`. Build locally from the exact tagged commit and
  upload verified assets to a **draft** GitHub Release; GitHub Actions is not used.
  Build only `aarch64-apple-darwin` (Apple Silicon), starting with 1.1.1 and
  all future releases (owner decision, 2026-11-30). Do not build or publish Intel
  or universal assets. The updater feed contains `darwin-aarch64` only. Keep
  historical release notes/evidence intact; 1.1.0 was the last Intel release.
  Verify the DMG, updater archive, signature, arm64 binary, checksums,
  release notes and `latest.json` before publishing
  with `pnpm run release:publish --approved`.
- Confirm the public feed and assets work without GitHub authentication and
  check Settings → Updates in the native panel. Report the release URL and
  checklist results. Installed users must be able to read the notes, download,
  then explicitly choose Install & relaunch.
- Reuse the existing updater signing key; keep its private half outside this
  repository and supply it privately to local release builds. Release artifacts
  must come from the exact tagged commit. Preserve uncommitted work and keep local account
  data, credentials, screenshots and QA recordings out of public commits.

## Automatic update discovery

Owner decision, 2026-11-30: automatic update discovery is always enabled on
launch and daily while running. Do not restore its settings switch or honor the
retired checkUpdatesOnLaunch=false preference. Discovery never downloads or
installs; preserve explicit Download and Install & relaunch actions, signed
updater verification, skipped versions and version-scoped unread dots.

## Dev stack (do not change ports)

- After every completed change, run `pnpm run dev:restart` without waiting for
  the user to ask to see localhost. Stop the project's existing dev processes
  first, then start the latest source with `pnpm run tauri dev` on port 5174.
  Verify Vite responds, the native build succeeds and a fresh dev app PID exists
  before handing back. Leave the latest native dev app running. Do not kill
  unrelated projects, the user's terminal/editor or the agent's ancestor processes.
- `pnpm run dev:restart` is also the owner's manual clean-restart command.
  On macOS it runs Tauri under the independent launchd supervisor; Tauri starts
  Vite using the normal beforeDevCommand. Both existing log paths remain available.
- Frontend: `vite --port 5174 --strictPort` → http://localhost:5174/
- Combined startup: `pnpm run run` starts Vite and Tauri on the configured port 5174.
- App: `tauri dev --config '{"build":{"devUrl":"http://localhost:5174","beforeDevCommand":""}}'`
  when Vite is already running. Both default configs use **5174**.
- The real UI surface is the **tray panel** (menu-bar icon click), not a browser
  tab. Tray clicks show the existing panel instantly; frontend updates arrive
  through Vite HMR. Keep this behavior in dev and release builds.
- Leave `custom-protocol` out of the Tauri dependency's permanent features.
  The Tauri CLI enables it for production builds. Enabling it during dev loads
  embedded `dist` assets and silently disconnects the panel from Vite.

### Native panel and HMR verification

- During dev QA, never target the app by `Orbilap`, the shared production bundle
  identifier, or `/Applications/Orbilap.app` through Computer Use, `open`, or
  Launch Services. App lookup can launch the installed production app even when
  the owner has explicitly quit it. First identify the running debug PID and
  exact executable; use a tool only if it can attach to that existing process
  without launching another app. If it cannot, record native UI verification as
  unavailable and use the owner’s dev-panel check. Never fall back to production.

- A plain browser has no Tauri IPC, so the app shows the
  "Couldn't load settings … (reading 'invoke')" empty state there. That is
  expected — the real provider list only renders inside the Tauri window.
  Browser/source checks alone do not prove that the native panel is current.
- `CliProviders.tsx` also exports `formatAgo`/`formatReset`, so React Fast
  Refresh bails out (`hmr invalidate … Could not Fast Refresh`) and the client
  does a full page reload instead. Do not mistake the reload for a failure.
- To prove the panel's webview receives HMR while open: move all preview tabs
  off port 5174, confirm an established WebKit connection with
  `lsof -nP -iTCP:5174`, then `touch` a frontend file and confirm a fresh
  `hmr update` line in `/tmp/orbilap-vite-5174.log`. An HMR log without a
  connected native client is insufficient.

## After EVERY task — run this checklist, no exceptions

For every feature and bug fix, implement and verify the change in the local
native dev panel. Complete these checks after every task:

1. **Typecheck**: `pnpm exec tsc --noEmit` (must exit 0).
2. **Tests**: `pnpm exec vitest run` (all files must pass).
3. **Restart dev**: follow [Dev stack](#dev-stack-do-not-change-ports).
4. **Live frontend** (for any change under `src/`):
   - Served source: `curl -s "http://localhost:5174/src/path/to/File.tsx" | grep -c "<expected-string>"`
   - HMR/reload pushed: `tail -n 3 /tmp/orbilap-vite-5174.log`
   - Live page (preview browser on 5174) via snapshot/evaluate — e.g. no stale
      copy in `document.body.innerText`.
5. **Rust changes** (for any change under `src-tauri/`): run `cargo check --offline`
   in `src-tauri/`, then confirm the `tauri dev` watcher rebuilt
   (`tail /tmp/orbilap-tauri-dev.log` shows `Finished dev profile`,
   new `target/debug/orbilap` PID).
6. **Report** the checklist results (typecheck/tests/live) in the final message.

## Deferred device management

- **Continuation trigger:** If the user asks to run, resume or grill device management, read
  [docs/DEVICE-SYNC.md](docs/DEVICE-SYNC.md#resume-in-a-new-chat) first. Use the
  `grilling` skill to review the open decisions before enabling the feature.
  The code and previous candidate evidence are retained; the feature is off
  in the default app and ordinary dev builds.

## Global panel shortcut implementation

The owner's configurable global panel shortcut uses the official
`tauri-plugin-global-shortcut` (locked at 2.4.0) in Rust, integrated with the
existing Tauri/React stack. It registers the chosen combination only; no arbitrary
key stream is monitored or stored. Settings remain in the existing private
machine-preference file. The webview uses narrow main-window IPC for recorder
state and guarded hiding; no general plugin registration permission was added.
Use `pnpm exec vitest run`, `cargo check --offline --locked` and
`cargo test --offline --locked` for changes, plus the native dev checklist above.

## Removed Floating usage

Owner decision, 2026-11-29: Floating usage is removed entirely. Do not restore its
window, preferences, IPC, monitoring branches or settings controls.

## Mandatory build cleanup

- After every successful build and verification of its replacement, delete superseded project-owned build outputs and temporary build directories. This includes old versioned installers, packages, archives, duplicate QA builds and intermediate compilation output. Keep only the latest verified output for each currently required platform/configuration; retain an older build only when the owner explicitly requests it, and record its purpose and removal condition.
- Before building, check for and remove already-obsolete outputs so a new build does not compound disk usage. After verification, finish cleanup before handing off the task. If the new build fails, preserve the last working build.
- Scope cleanup to identified generated paths owned by this project. Preserve source, Git history, dependencies, signing material, user data and files needed by a running app or concurrent build. Never use a broad recursive deletion or blanket Git cleanup as a substitute for identifying build artifacts.
- Record the cleaned paths and measured disk space reclaimed in the task evidence. If cleanup cannot be completed, report the exact remaining paths and reason; do not silently leave old builds accumulating.

## Mandatory large-file housekeeping

- The owner's goal is to keep each project's contribution to macOS Storage > Documents > Large Files minimal. Apply this rule to every task, including debugging, testing, downloads and documentation, even when no build is produced. Keep a file only while it serves a current project need; do not accumulate files just in case.
- Before handing off, inventory project-owned files of 100 MB or more, and check generated folders for large aggregate usage. This is a project audit threshold, not a claim about the macOS listing threshold. Remove obsolete or duplicate files and report the path, size and current purpose of each large file retained. Review existing leftovers as well as files created by the task.
- Remove unneeded installers, setup app copies, packaged Electron runtimes, Rust intermediate libraries/debug symbols, archives, downloaded bundles, temporary test datasets, diagnostic dumps, verbose logs, screen recordings and duplicate screenshots when their task is finished. Keep only deliverables actually required by the owner. Do not retain separate provider/QA copies of the same runtime or package without a current functional need.
- Put temporary task artifacts in a designated temporary directory and clean it before handoff. Keep concise verification notes and the smallest useful evidence. Large evidence needed for an unresolved issue or pending owner review must have a recorded reason and removal condition; remove it when that condition is met. Prefer overwriting a stable output path to creating dated/versioned duplicates.
- Routine removal of identified disposable project artifacts is part of finishing the task. Preserve source assets, user data, installed apps, active dependencies, signing material and files used by running processes. Do not delete necessary files merely to empty the macOS list. Record cleaned paths and measured reclaimed space; report anything left unresolved. These instructions require task-end cleanup and do not constitute an automatic background cleaner.
- Enforce artifact retention in the build, packaging and test scripts themselves; AGENTS.md instructions alone are insufficient. After a verified successful run, automatically remove owned extracted .app verification copies, temporary test homes and staging directories, leaving only required current deliverables and concise evidence. Preserve active files and the last working deliverable on failure. Verify two consecutive runs do not accumulate duplicate app bundles or superseded outputs. Record missing script enforcement as open work, not as an implemented fix.

## Build performance and current compiler cache

The owner requested reduced build latency on 2026-11-29. `pnpm build` uses scripts/frontend-build.mjs: unchanged inputs and an intact dist manifest reuse the verified frontend output across architecture builds. Source, assets, environment, Node or lockfile changes and missing/modified output force TypeScript and Vite again. Independent release checks and tests are still mandatory.

Rust development/test profiles omit embedded debug symbols; release uses full LTO with 4 codegen units and size optimization. Keep the current Cargo dependency and incremental cache to make repeat builds fast; it is an explicit current-use compiler cache, not a retained old deliverable. Remove superseded profile experiments and obsolete app/bundle copies; do not run cargo clean after every task. Use a symbol-enabled temporary profile override when debugging requires it, and clean that temporary profile afterwards. Prefer the compact full-LTO/4-codegen-unit profile; do not restore ThinLTO/16 merely for speed because the owner rejected doubling executable size. Port 5174, Apple Silicon-only distribution, signing, updater verification and release approval rules remain unchanged.

## Local test output versus public release

Owner decision, 2026-11-29: when the owner asks for a test build, test output or local installer at the existing version, use the fast local-test path. Defer security scans/audits, full unit/regression and browser/native integration suites, release-note/publication checks, other-platform builds and installation rehearsals to an explicitly requested GitHub/public release or new version. Keep compilation/typechecking, required packaging signatures and checksum/architecture/version integrity checks, and cleanup of temporary output. Do not disable runtime trust, TLS, signature verification, host integrity or rollback. Record checks actually run and skipped; a local test is not release approval. Run the full release/security gate on the exact final source before a new version or GitHub/public publication. This decision supersedes older instructions that require the full release gate for every local test package.

## Compact same-version local tests

The owner superseded the earlier ThinLTO/16 tradeoff on 2026-11-29: use full LTO and four codegen units to keep the executable near its original size. The matched-source stripped executable returned from 11,325,000 bytes to 5,370,848; the real Tauri test bundle measured 5,356,208 bytes and its ZIP 6,961,106 bytes. Do not double the application size to shorten compilation.

For a requested same-version test output, run `pnpm build:test`, not the full release gate. It produces one current host-architecture ZIP in local-test-artifacts, preserving the previous verified archive on failure. It compiles/typechecks and verifies signatures, architecture, version and archive contents; it skips full security/regression/integration suites and publication work. A version differing from a retained release-artifacts/latest.json is rejected by this path and must use the full new-version workflow. New versions and GitHub/publication still require all release/security gates. The test builder preserves Cargo's pre-strip linked binary and timestamp after creating the stripped delivery bundle, avoiding an unnecessary relink on the next identical run. Temporary app and backup copies are removed at completion; runtime signature, TLS, host/account protections and updater behavior stay active.
