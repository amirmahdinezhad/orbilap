# Quiet reset hover and prefetched inventory

2026-11-30 · Implemented; automated/synthetic live checks passed;
native visual acceptance Review.

Owner requested no hover background and ready reset data before opening.
Reset balance hover/press now explicitly transparent,without shadow/scaling;
focus ring remains. Added view-scoped useResetInventory to prefetch inventories
when card quota confirms available credits,deduplicating prefetch/click/reopen.
Cache scope includes workspace,account membership/connection and usage refresh;
obsolete completions return null,failed reads retry rather than retain failure.
Opening a credit-bearing sheet waits for ready data,then supplies initialData
to BankedResetSection. Loaded content paints immediately with no mount/reopen
reload/shimmer. Early click shares pending read;failure uses existing error toast.
Refresh/use causes reread. Existing prepare/confirm/consume is unchanged and
revalidates eligibility;no real credits consumed during QA. Cache stays in memory
and does not persist inventory. Applied emil-design-eng/animate: remove pointer
paint/loading flash,reuse modal motion. DESIGN updated.

Checks: tsc --noEmit passed; final full Vitest540 tests/49 files passed;
production build and whitespace passed. Tests cover deduplication,scope change/
late result discard,failed prefetch retry,prefetched section immediate content,
refresh generation reload,and actual App click/reopen with one inventory read
and no Loading resets. Initial new hook test had a mock promise reused across
calls; corrected fixture and final full run passed. Existing reset confirmation/
consume tests pass. Browser fixture using actual hook/AccountSettings showed
inventory on first open and reopen with zero skeleton nodes. CSSOM confirmed
hover/press background transparent. Browser moved off5174. No credential/backend/
Rust/dependency/version/publication changes. JS/CSS861,245→862,050 raw(+805),
gzip244,033→244,330(+297).

Dev restart passed: Vite HTTP200 on5174,served App contains loadResetInventory;
native dev build0.49s,fresh target/debug/orbilap PID92183. Native WebKit connected
before App touch for HMR. Opened existing dev only through its socket;latest dev
left running. Native visual acceptance remains owner Review because CUA cannot
safely attach existing debug PID. Owner check: DEV home,hover count has no fill;
click ready reset count shows inventory immediately,reopen no shimmer;refresh
updates inventory,opening never consumes a reset.

Cleanup removed .tmp-ready-reset HTML/entry(1,493 logical/8,192 allocated bytes),
no screenshot files saved,Vite replaced old dist. Recursive inventory found no
file>=100MiB. Retained target5.4GiB current compiler cache,node_modules176MiB
dependencies,dist1MiB frontend,release-artifacts28MiB published outputs,
local-test-artifacts6.6MiB prior verified output. Existing retention-script
enforcement remains open. Unrelated work preserved.

# Open resets from home icon/count

2026-11-30 · Implemented; automated/synthetic live checks passed;
native visual acceptance Review.

Owner requested clicking either reset icon or count on a home card to open its
resets. Converted read-only count into one transparent accessible button with
dialog semantics,busy disabled state,focus ring and explicit pointer focus for
WebKit return-focus. Click calls account-specific navigation with resetsOnly;
AccountSettings reuses its AppModal and BankedResetSection in a reset-only sheet
without edit/remove/device controls. More options still shows ordinary account
settings. Opening only reads inventory; consume/review/confirmation and account
scope remain unchanged. Applied emil-design-eng/animate: preserve inline metadata
appearance,reuse existing modal motion; DESIGN updated.

Checks: tsc --noEmit passed; all537 Vitest tests/48 files passed; production build
and whitespace passed. Updated count role assertions. Extended App integration
coverage: click actual icon SVG,open Banked resets for the account,show available
credit,omit rename/remove,consume never called,close restores balance focus,
Enter reopens. Existing reset use/review tests pass. Synthetic actual
AccountSettings reset-only fixture confirmed inventory+Use control,close return
focus and keyboard reopening. No real reset redeemed or account modified.
No new dependencies/Rust/security/backend changes. Bundle860,765→861,245 raw
(+480),gzip243,869→244,033(+164).

Dev restart passed: native build0.52s,fresh target/debug/orbilap PID89791,Vite
HTTP200 on5174,served WorkspaceAccounts contains direct reset navigation.
Native WebKit connected before source touch for HMR; existing dev opened only
through its socket and left running. Native visual acceptance remains owner
Review because CUA cannot safely attach existing debug PID. Owner check: DEV
home reset icon/count opens correct inventory;close restores focus;opening
never applies a reset;More options remains ordinary account settings.

Cleanup removed .tmp-reset-open HTML/entry(1,427 logical/8,192 allocated bytes),
browser moved off5174,no screenshots saved,Vite replaced old dist. Recursive
inventory found no file>=100MiB. Retained target5.4GiB current compiler cache,
node_modules176MiB dependencies,dist1MiB frontend,release-artifacts28MiB published
outputs,local-test-artifacts6.6MiB prior verified output. Existing retention-script
enforcement open;no version/install/publication;unrelated work preserved.

# Match Grace period warning color

2026-11-30 · Implemented; automated/synthetic live checks passed; native visual
Review. Owner requested red Grace period text. It now inherits the payment
warning time color, preserving regular weight/spacing and existing conditions.
Applied emil-design-eng/animate: CSS color only; DESIGN updated.
Typecheck,537 Vitest tests/48 files,production build and whitespace passed.
Browser computed time/label colors matched in dark RGB243,163,163 and light
RGB181,67,67. No new tests for reversible color-only edit. Bundle860,775→860,765
raw(-10),gzip243,927→243,869(-58). No account/security/Rust/dependency changes.
Dev restart passed; native build0.49s,fresh debug PID87928,Vite HTTP200,served CSS
has inherit,native WebKit connected before home.css touch for HMR. Opened existing
dev only via its socket; left dev running. Owner native check: grace label red
beside time in both themes; CUA cannot safely attach existing debug PID.
Cleanup removed .tmp-grace-color/index.html and directory(342 logical/4,096
allocated bytes),no screenshots saved,Vite replaced old dist. Recursive inventory
found no file>=100MiB. Retained target5.4GiB current compiler cache,
node_modules176MiB dependencies,dist1MiB frontend,release-artifacts28MiB published
outputs,local-test-artifacts6.6MiB prior verified output. Existing retention-script
enforcement open; no version/install/publication. Unrelated work preserved.

# Grace period text beside account time

2026-11-30 · Implemented; automated/synthetic live checks passed;
native visual acceptance Review.

Owner explicitly chose Grace period text to the right of the time on home cards.
SubscriptionExpiry now appends muted inline text with6px spacing for ChatGPT
Plus only when billing confirms paymentRequired,a valid future grace deadline
and no provider-confirmed expired access. Works with countdown/date preferences;
removes label when deadline passes or payment is resolved. Unknown dates never
infer grace or a seven-day duration. Preserved time datetime/full accessible
payment warning and tooltip. Applied emil-design-eng / animate: static metadata,
no new motion. DESIGN updated.

Research context from preceding turn: official renewal help does not specify a
universal Plus grace duration/name; no claim of official seven-day entitlement
is made. User chose this UI label; detection uses existing provider billing
metadata,not a local extension. Source:
https://help.openai.com/en/articles/7242622-troubleshooting-chatgpt-plus-or-pro-renewal-payments
No billing endpoint,credential,account state or access behavior changed.

Checks: tsc --noEmit passed; full Vitest537 tests/48 files passed; production
build and whitespace passed. Updated existing identity billing test to verify
visible trailing Grace period during confirmed Plus grace and disappearance at
deadline; renewal/unknown-date/date/countdown tests pass. Synthetic actual
SubscriptionExpiry showed label on the same line to right of countdown with
6px gap,accessible payment/grace text,and visible muted label in light theme.
Browser moved off5174. JS/CSS860,466 →860,775 raw(+309),gzip243,847 →243,927(+80).

Dev restart passed: Vite HTTP200 on5174,served source has account-grace-label;
native dev build0.56s,fresh target/debug/orbilap PID86323. Native WebKit connection
verified before SubscriptionExpiry touch for HMR. Opened existing dev only via
its single-instance socket; latest native dev left running. Native visual
acceptance remains owner Review because CUA cannot safely attach existing debug
PID. Owner check: confirmed Plus grace account on DEV home,Grace period appears
right of its time in both themes/time preferences,ordinary accounts unchanged.

Cleanup: removed .tmp-grace-label HTML/entry(876 logical/8,192 allocated bytes),
no screenshots saved. Vite replaced old dist. Recursive inventory found no file
>=100MiB. Retained target5.4GiB current compiler/dependency cache per owner policy,
node_modules176MiB dependencies,dist1MiB current frontend,release-artifacts28MiB
published outputs,local-test-artifacts6.6MiB prior verified output. Existing
retention-script enforcement remains open. No Rust/dependency/version/install/
publication changes; unrelated work preserved.

# Pipe between native menubar providers

2026-11-30 · Implemented; native renderer/automated checks passed;
visual acceptance Review.

Owner requested a pipe between provider usage groups in the native menubar.
Added provider-boundary detection and a centered | glyph with20px retina/10pt
extra width between adjacent distinct known providers. No leading/trailing pipe,
no separator between labels of the same provider. Shift subsequent text,
provider marks,progress bars and reset tracks together. Plain-text fallback
uses the same boundaries. Preserved template/accent tint,logo choices,tooltip
and limit content. Applied emil-design-eng / animate: static native composition,
no new motion. DESIGN updated.

Checks: tsc --noEmit passed; all537 Vitest tests/48 files passed;
cargo check --offline --locked passed; cargo test --offline --locked passed
303 unit+8 integration tests,10 opt-in tests ignored. New native renderer test
checks empty/single/same-provider/mixed fallback strings and all three metric
styles: mixed-provider width adds exactly20px and alpha pixels prove the pipe
is painted. Existing provider-mark/progress/timeline tests pass. Whitespace
passed. Native dev watcher rebuilt successfully; final pnpm run dev:restart
succeeded with native build0.15s,fresh target/debug/orbilap PID83232,Vite HTTP200
on5174 and native WebKit connection. Existing dev opened through its own socket;
latest dev left running. Native visual acceptance remains owner Review because
CUA cannot safely attach existing debug PID without production launch risk.
Owner check: DEV menubar with2+ providers shows one | at each provider boundary
in numeric/progress/reset timeline modes and both menu-bar appearances.

No frontend source/dependency/security/account changes; no production bundle
or release was requested. Frontend bundle unchanged from previous verified build.
Cleanup: no diagnostic media generated; removed empty synthetic integration
home orbilap-it-userdata-82539 from system temp. Recursive project inventory found
no file>=100MiB. Retained target5.4GiB current compiler/dependency cache per owner
policy,node_modules176MiB dependencies,dist1MiB latest frontend,
release-artifacts28MiB published outputs,local-test-artifacts6.6MiB prior verified
local output. No superseded deliverable created. Retention-script enforcement
remains open. No version/install/publication; unrelated work preserved.

# Remove final Limit colors row bottom padding

2026-11-30 · Implemented; automated/synthetic style checks passed;
native visual acceptance Review.

Owner supplied the missing screenshot and identified Limit colors as the row
with excess bottom padding. Removed12px bottom padding from the final direct
Menubar setting row; top12px,description/switch alignment and sheet bottom inset
remain. Provider card/divider clearance remains unchanged. This resolves the
previous unidentified padding request. Applied emil-design-eng / animate:
static spacing only; DESIGN updated. No new tests for reversible CSS refinement.

Checks: tsc --noEmit passed; all537 Vitest tests /48 files passed; pnpm build and
whitespace passed. Real row markup/project styles fixture measured final row
padding top12px/bottom0 in both themes; earlier row remained12px/12px.
JS/CSS860,381 →860,466 raw(+85),gzip243,783 →243,847(+64). No dependency,Rust,
account/credential behavior,installer/version/publication changes.

Dev restart passed: Vite HTTP200 on5174,served source contains final-row rule;
native dev build0.18s,fresh target/debug/orbilap PID81733. Native WebKit connection
verified before surfaces.css touch for HMR. Opened existing dev only through
its own single-instance socket; latest dev left running. Native visual
acceptance remains owner Review because CUA cannot safely attach debug PID.
Owner check: DEV Settings→Menubar→Limit colors,bottom whitespace reduced in
both themes with switch/help unchanged.

Cleanup: removed .tmp-final-row HTML/entry(924 logical/8,192 allocated bytes),
browser moved off5174,no saved screenshots. Vite replaced old dist. Recursive
inventory found no file>=100MiB. Retained target5.4GiB current compiler/dependency
cache per owner policy,node_modules176MiB dependencies,dist1MiB current frontend,
release-artifacts28MiB published outputs,local-test-artifacts6.6MiB prior verified
local output. Existing retention-script enforcement remains open; unrelated work
preserved.

# Separate Claude & GPT badge row

2026-11-30 · Implemented; automated/synthetic live checks passed;
native visual acceptance Review.

Owner requested placing Claude & GPT badges on the next line. Inserted a
noninteractive aria-hidden flex break before the first Claude & GPT choice when
another model precedes it. Both period choices stay in the same Radix multiple
group and DOM/keyboard order. No leading blank row for a Claude-only group;
natural wrapping remains for narrow widths. Antigravity shimmer mirrors the
same break. Preserved24px faces,32px targets,8px visible gaps,full accessible
labels,selected state/provider writes and no hover/press paint. Applied
emil-design-eng / animate: static layout only; DESIGN updated. No new tests for
this reversible layout refinement.

Checks: tsc --noEmit passed; all537 Vitest tests /48 files passed; production
build and whitespace passed. Actual UsageLimitChoices fixture in430px container
measured Gemini y328/328,Claude & GPT y360/360 in both themes,zero overflow.
ArrowRight from Gemini Weekly moved focus to Claude & GPT5-hour across the
break. Browser moved off5174. JS/CSS860,030 →860,381 raw(+351),gzip243,726
→243,783(+57). No new dependency/Rust/account/version/publication changes.

Dev restart passed: Vite HTTP200 on5174,served source has limit-row-break;
native dev build0.17s,fresh target/debug/orbilap PID80068. Native WebKit connection
preceded touching UsageDisplayControls for HMR. Opened only existing dev through
its single-instance socket; latest dev left running. Native visual acceptance
remains owner Review because CUA cannot safely attach existing debug PID.
Owner check: DEV Settings→Menubar,Claude & GPT starts on row2 after Gemini,
keyboard navigation/selection and reduced-motion unchanged.

Cleanup: removed .tmp-limit-rows HTML/entry(904 logical/8,192 allocated bytes),
no saved screenshots; Vite replaced old dist. Recursive project inventory found
no file>=100MiB. Retained target5.4GiB current compiler/dependency cache per owner
policy,node_modules176MiB dependencies,dist1MiB current frontend,
release-artifacts28MiB published outputs,local-test-artifacts6.6MiB prior verified
local output. Existing retention-script enforcement remains open; unrelated work
preserved.

# Keep green only on Active badge

2026-11-30 · Implemented; automated/synthetic live checks passed;
native visual acceptance Review.

Owner clarified that active home card button backgrounds should be normal and
only Active badge should retain the status treatment. Removed active-only
background/ink rules for action buttons, plan badges and monograms. Scoped green
identity tokens to Active label alone, preserving its dot; ordinary neutral card
material, circular buttons, focus/hover/disabled/busy semantics and disconnected
warning remain. Workspace picker current-card unchanged. Applied emil-design-eng
/ animate: static style scoping, no new motion. DESIGN updated. Prior missing
screenshot padding request remains unmodified pending section identification.

Checks: tsc --noEmit passed; all537 Vitest tests /48 files passed; pnpm build and
whitespace passed. Actual AccountIdentity/Button fixture with project styles
compared active/inactive action controls, monogram and plan badge background+ink
in both themes; all matched. Active badge retained green fill/ink. No new tests
for this reversible CSS-only refinement. Production JS/CSS860,584 →860,030 raw
(-554), gzip243,755 →243,726(-29). No dependency/Rust/account behavior changes.

Dev restart passed: Vite HTTP200 on5174, served CSS has Active-only rule; native
dev build0.15s and fresh target/debug/orbilap PID78529. Native WebKit connection
preceded orbilap.css touch for HMR. Existing dev opened through its own
single-instance socket, with no production launch; latest dev left running.
Native visual acceptance remains owner Review because CUA cannot safely attach
existing debug PID. Owner check: DEV home, compare active/inactive buttons,
monogram and plan badges in both themes; only Active label should be green.

Cleanup: removed .tmp-active-badge-only HTML/entry(1,218 logical/8,192 allocated
bytes); browser moved off5174, no saved screenshots. Vite replaced old dist.
Recursive project inventory found no file>=100MiB. Retained target5.4GiB current
compiler/dependency cache per owner policy,node_modules176MiB dependencies,
dist1MiB current frontend,release-artifacts28MiB published outputs,
local-test-artifacts6.6MiB prior verified local output. Existing retention-script
enforcement remains open. No installer/version/publication; unrelated work
preserved.

# Neutral active home account cards

2026-11-30 · Implemented; automated/synthetic style checks passed;
native visual acceptance Review.

Owner requested removing the green background from active first-page cards.
Home active account cards now share the regular card fill/shadow in both themes;
removed their full green surface and green inset ring. Small Active label/dot,
monogram/plan treatment, disconnected warning edge and switching semantics remain.
Workspace picker current-card green treatment is preserved outside this scope.
Applied emil-design-eng / animate: static material refinement, no motion changes.
DESIGN updated; no new test for reversible CSS-only change.

Checks: tsc --noEmit passed; all537 Vitest tests /48 files passed; pnpm build and
whitespace passed. Browser fixture using actual home/surface/Orbilap styles
measured active/inactive fill+shadow equal: dark RGB28 and same panel shadow;
light RGB255 and same panel shadow. Small active status stayed green; disconnect
warning ring remained; picker current-card still green. No app settings changed.
Production JS/CSS860,342 →860,584 raw(+242), gzip243,770 →243,755(-15).

Dev restart passed: Vite HTTP200 on5174, served CSS has neutral active-card rule,
native dev build0.15s and fresh target/debug/orbilap PID76992. Native WebKit
connection verified before touching orbilap.css for HMR. Opened existing dev
through its single-instance socket only; left latest native dev running.
Native visual acceptance remains owner Review because CUA cannot safely attach
existing debug PID without possible production launch. Owner check: DEV home
active/inactive card backgrounds match in both themes; Active label remains.
No Rust/dependency/account behavior, installer/version/publication changes.

Cleanup: removed .tmp-neutral-home HTML/entry(894 logical/8,192 allocated bytes),
browser moved off5174, no saved screenshots. Vite replaced old dist. Recursive
project inventory found no file>=100MiB. Retained target5.4GiB current compiler/
dependency cache per owner policy,node_modules176MiB active dependencies,
dist1MiB latest frontend,release-artifacts28MiB published outputs,
local-test-artifacts6.6MiB prior verified local output. Existing retention-script
enforcement remains open. Unrelated work preserved.

# Short generic Gemini badges

2026-11-30 · Implemented; automated/synthetic live checks passed;
native tray-width acceptance Review.

Owner requested removing Gemini text so limit badges fit more compactly on one
line. Generic Gemini badges now visually show only5h/1w. Named model variants
and Claude & GPT remain distinct. Full accessible account/model/period names,
stored selection keys and behavior remain. Corresponding generic shimmer faces
now48px instead of76/78px. Applied emil-design-eng / animate: text and placeholder
width only; no new motion or style. DESIGN updated. Existing wrapping remains
for narrower card bodies rather than creating horizontal overflow; fitting all
four choices at the owner's actual tray width remains a native acceptance check.

Verification: tsc --noEmit passed; all537 Vitest tests /48 files passed; production
build and whitespace passed. Synthetic actual UsageLimitChoices in430px container
returned visible5h,1w,Claude & GPT5h,Claude & GPT1w on the same y coordinate,
without overflow, while full Gemini accessible names remained. This direct group
fixture does not prove the narrower native card-body line layout. No new test
for reversible copy refinement. JS/CSS860,328 →860,342 raw(+14), gzip243,712
→243,770(+58). No Rust/dependency/account/version/publication changes.

Dev restart passed: Vite HTTP200 on5174; served source includes Gemini visual
omission; native dev build0.16s and fresh debug PID75727. Native WebKit connection
verified before touching UsageDisplayControls for HMR. Opened existing dev only
through its single-instance socket; latest dev left running. Native visual
acceptance remains owner Review because CUA cannot safely attach the existing
debug PID without possible production launch. Owner check: DEV Settings→Menubar,
Gemini badges show only5h/1w; inspect actual card wrapping and keyboard focus.

Cleanup: removed .tmp-short-gemini HTML/entry(708 logical/8,192 allocated bytes),
no saved screenshots. Vite replaced old dist. Recursive project inventory found
no file>=100MiB. Retained target5.4GiB current compiler/dependency cache per owner
policy,node_modules176MiB active dependencies,dist1MiB current frontend,
release-artifacts28MiB published output,local-test-artifacts6.6MiB prior verified
local output. Existing retention-script enforcement remains open; unrelated work
preserved.

# Quiet badge edges and shimmer loading

2026-11-30 · Implemented; automated/synthetic live checks passed;
native visual acceptance Review.

Owner found selected badge border exaggerated and requested shimmer instead
of loading. Removed selected badge inset ring/drop shadow, retained segmented
sheen/fill and pill shape. Halved unselected shared border opacity. Existing
segmented controls keep their original shadow/ring. Replaced ProviderLimits
visible spinner/copy with shared Skeleton shimmer variant in badge geometry:
two48px faces for Codex/Claude, four model-sized faces for Antigravity,24px high
inside32px targets. Card/provider mark stay visible. Loading text remains
screen-reader-only, status has aria-busy; success/failure removes placeholders.
Shimmer is1.8s linear transform on a faint overlay; reduced-motion and keyboard
modality are static. Applied emil-design-eng / animate: loading state indication,
no added entry/selection motion or hover/press paint. DESIGN/usage docs updated.

Checks: tsc --noEmit passed; all537 Vitest tests /48 files passed; pnpm build and
whitespace passed. Existing three-provider failure tests now check busy status,
2/4 shimmer faces, hidden status copy, no loading ring and restored choices after
failure. Synthetic actual WorkspaceMenuBar/styles in both themes at360px showed
six24px skeleton faces, no card overflow, static keyboard variant, all skeletons
removed after resolve. Selected computed box-shadow none/border transparent;
unselected border alpha0.5 in both themes. Reduced-motion disabling verified
in CSS (not through OS preference changes). Browser moved off5174.
Production JS/CSS858,812 →860,328 raw bytes(+1,516), gzip243,008 →243,712(+704).
No new dependency, Rust, credential/account behavior, installer/version/publication.

Dev restart passed: Vite HTTP200 on5174, served source contains shimmer group,
native dev build0.18s, fresh target/debug/orbilap PID71497. Native WebKit connection
established before touching WorkspaceMenuBar for HMR. Opened only the existing
dev via its own single-instance socket; latest dev left running. Native visual
acceptance remains owner Review because CUA cannot safely attach debug PID
without possible production launch. Owner check: DEV Settings →Menubar, observe
pending shimmer and loaded quiet badges in both themes/reduced-motion.

Cleanup: deleted .tmp-limit-shimmer HTML/entry(1,844 logical/8,192 allocated bytes),
no screenshot files saved. Vite replaced old dist. Recursive project inventory
found no file>=100MiB. Retained target5.4GiB current compiler/dependency cache,
node_modules176MiB active dependencies,dist1MiB latest frontend,
release-artifacts28MiB published outputs,local-test-artifacts6.6MiB prior verified
local output. Existing retention-script enforcement remains open. Unrelated work
preserved.

# App-style limit badges and divider clearance

2026-11-30 · Implemented; automated/synthetic live checks passed;
native visual acceptance Review.

Owner requested matching the app badge style/rounding, wider minimum badges,
and margin between cards and the following divider. Badge faces now use pill
rounding and 48px minimum width (was32px), with10px horizontal padding. Retained
24px face height,32px desktop targets and8px equal face gaps. Selected badge
faces share the existing segmented control's sheen, fill, shadow and subtle
inset edge through one CSS rule in orbilap.css. Unselected quiet outline/muted
ink and no hover/press background/scaling remain. Provider list has16px bottom
padding before its following divider. Applied emil-design-eng / animate:
shared static design tokens, no new motion. DESIGN updated. No new tests for
this reversible CSS-only change; existing behavior tests preserved.

Checks: tsc --noEmit passed; all537 Vitest tests /48 files passed; production
build and whitespace passed. Synthetic real WorkspaceMenuBar/styles at360px in
both themes measured48px short-period faces,24px heights,pill rounding,16px gap
to divider and no card overflow. Selected dark faces computed the app's existing
segmented sheen/shadow. Browser moved off5174. Production JS/CSS858,731 →858,812
raw bytes(+81), gzip242,972 →243,008(+36). No dependencies, Rust, credentials,
account behavior, version, installer or publication changes.

Dev restart passed: Vite HTTP200 on5174; served CSS includes wider badge rule;
native dev build0.18s, fresh target/debug/orbilap PID68740. Established native
WebKit connection preceded surfaces.css touch for HMR. Opened only existing dev
via its own single-instance socket; left latest dev running. Native visual
acceptance remains owner Review because CUA cannot safely attach existing debug
PID without possible production launch. Owner check: DEV Settings →Menubar,
compare badge material/rounding to app controls, wider5h/1w and clearance above
Limit colors divider in both themes; focus/reduced-motion remain static.

Cleanup: removed .tmp-badge-material HTML/entry(1,631 logical/8,192 allocated
bytes), no saved screenshots. Vite replaced old dist. Recursive project inventory
found no file>=100MiB. Retained target5.4GiB current compiler/dependency cache per
owner policy, node_modules176MiB dependencies, dist1MiB current frontend,
release-artifacts28MiB published outputs, local-test-artifacts6.6MiB prior verified
local output. Existing retention-script enforcement remains open. Unrelated work
preserved.

# Static icon and limit cards

2026-11-30 · Implemented; automated/synthetic live checks passed;
native visual acceptance Review.

Owner requested removing the accordion and provider names. Replaced disclosure
headers/summaries with shared SettingsCard: always-visible home inset group,
20px icon rail, 12px padding/gap and wrapping selectable 24px badges. No provider
or account name, arrow, disclosure trigger or repeated summary is rendered.
Provider identity remains in accessible group labels; missing-account/error/
loading/empty states are retained. All active member limits now read on entering
Menubar; local state persists through selection/busy rerenders. Workspace/account
keys still reset data on identity changes. Removed superseded summary quota
cache/callback and disclosure state from WorkspaceMenuBar. Preserved first/last
limit provider activation, saved keys, plan defaults, busy guards, Radix choice
keyboard semantics, static pointer material and 8px face gaps. Applied
emil-design-eng / animate: static layout, no reveal motion for these cards.
DESIGN and usage preferences updated.

Verification: tsc --noEmit passed; full Vitest 537 tests /48 files passed;
pnpm build and whitespace passed. Updated disclosure tests to verify all cards
and limits simultaneously, no titles/triggers, one read per provider and no save
on render/rerender; retained activation, busy, account-change and failure tests.
Initial runs caught superseded disclosure assertions; final full run passed.
Synthetic actual WorkspaceMenuBar/styles at360px in both themes: two cards
56px/88px natural heights, no horizontal overflow or arrows, 24px badges.
Visible content is icon + limit choices; click selects a limit directly, keyboard
arrow focus works. Detected and corrected a CSS name collision with the existing
modal settings-card by using ui-settings-card before final checks.
Production JS/CSS 861,325 →858,731 raw bytes (-2,594), gzip244,016 →242,972 (-1,044).
No dependency, Rust, credential, version, installer or publication changes.

Dev restart passed: native dev build0.16s, fresh target/debug/orbilap PID66305,
Vite HTTP200 on5174, served source includes SettingsCard. Native WebKit connection
verified before touching WorkspaceMenuBar for HMR. Opened only the existing dev
process through its own single-instance socket; latest dev left running.
Native visual acceptance remains owner Review because CUA cannot safely bind
the debug PID without possible production launch. Owner check: DEV Settings →
Menubar, both provider cards directly show icon/choices, no titles or arrows;
choose/remove limits with pointer and keyboard in both themes/reduced motion.

Cleanup: removed .tmp-static-limits HTML/entry (1,700 logical /8,192 allocated
bytes); browser moved off5174, no screenshots saved. Vite replaced old dist.
Recursive inventory found no file >=100MiB. Retained target5.4GiB current compiler
cache per owner policy, node_modules176MiB dependencies, dist1MiB current frontend,
release-artifacts28MiB published outputs, local-test-artifacts6.6MiB last verified
local output. Existing retention-script enforcement remains open; unrelated work
preserved.

# Unified compact badges in both disclosure states

2026-11-30 · Implemented; synthetic live checks passed; native visual Review.

Owner requested much shorter limit badges and matching presentation in open
and closed cards. Shared Badge now owns the same 24px face in both summary
and editable choices (previous expanded face 36px), with 6px radius, 11px type
and 2px/6px padding. Shared LimitBadgeLabel renders model plus semibold short
period in both places without a dot. Selected editable badges match summary
neutral fill/text; unselected badges retain quiet border/muted ink. Desktop
button targets are 32px with 4px transparent vertical padding; visible gaps
remain 8px in both axes. DESIGN records this compact variant superseding the
previous larger target/pill. Applied emil-design-eng / animate: shared static
composition, no new animation; existing reveal/focus/pointer rules preserved.
Account names remain absent and cached provider detail behavior remains.

Browser QA used actual WorkspaceMenuBar/styles at 360px with synthetic data.
Measured selected/summary dark styles identical: 24px height, 70.73px width,
11px font, 15.4px line, 2px/6px padding, 6px radius, RGB48 fill/RGB242 ink.
Light state matched at 24px, RGB206 fill/RGB36 ink. All editable targets=32px,
no overflow, row and column face gaps=8px. Click changed selected state and
ArrowRight/Space changed the adjacent choice; reopening retained data. Full
accessible names remain. Browser moved off 5174. Native visual acceptance of
these badges remains owner Review because CUA cannot safely attach the existing
debug PID without possible production launch. Owner check: DEV Settings →
Menubar, compare selected badges open/closed, both themes, focus/reduced motion.

Typecheck passed; final full Vitest passed all539 tests /48 files. A prior
run was interrupted by dev restart; the final rerun completed normally.
Production build completed and unchanged-output verification passed. JS/CSS 861,486 → 861,325 raw bytes (-161), gzip 243,938 → 244,016 (+78).
Dev restart passed; Vite HTTP200 on5174, native dev build finished in0.48s,
fresh target/debug/orbilap PID63966. Served CSS/JS contain compact badge and
shared label; native WebKit connection preceded surfaces.css touch and fresh
HMR at00:15:32. Opened only the existing dev process via its own single-instance
socket. Latest dev left running. No Rust/dependency/credential behavior change.

Cleanup: removed .tmp-unified-badges HTML/entry (1,614 logical /8,192 allocated
bytes); no saved screenshots. Vite replaced old dist assets. Recursive inventory
found no file >=100MiB. Retained target5.4GiB current compiler/dependency cache,
node_modules176MiB active dependencies, dist1MiB latest frontend,
release-artifacts28MiB published output and local-test-artifacts6.6MiB prior
verified local output. Retention-script enforcement remains open. No installer,
version or publication; unrelated work preserved.

# Denser limit chips and provider headers

2026-11-30 · Implemented; automated and synthetic live checks passed;
native visual acceptance Review.

Owner requested smaller chip gaps and no account names in Providers & limits.
Removed the active-account subtitle from these headers; retained the no-active
account explanation and existing active account resolution/accessible option
names. Reduced visible horizontal and vertical gaps from 12px to 8px. Faces
are 36px high inside 44px targets with 4px vertical padding; no added row gap.
Applied emil-design-eng / animate: static spacing/copy, unchanged hover/press
material, focus, cached provider details and existing reveal motion. DESIGN and
usage preferences updated.

Checks: tsc --noEmit passed; all 539 Vitest tests / 48 files passed on final
source; pnpm build and whitespace check passed. Updated existing account-switch
coverage to assert the actual accessible limit choices use the switched account,
and provider component tests assert account subtitles are absent. The first
full run failed the superseded App subtitle assertion; final full rerun passed.
Synthetic actual WorkspaceMenuBar/styles at 360px in both themes measured 8px
horizontal and vertical face gaps, 36px faces / 44px targets, zero account
subtitles and no group overflow. Collapsing/reopening preserved choices without
loading. Production JS/CSS 861,699 → 861,486 raw bytes (-213), gzip
244,009 → 243,938 (-71). No new dependency or Rust/account behavior changes.

Dev restart passed: Vite HTTP 200 on 5174, served CSS has gap: 0 8px and served
provider source has no active.name subtitle. Native dev build passed in 0.56s,
fresh debug PID 59507; established native WebKit connection verified before
touching surfaces.css for HMR. Opened the existing development panel through
its own single-instance socket, with no production launch. Latest dev left
running. Native visual acceptance of this change remains owner Review; CUA
cannot safely bind the existing debug PID. Owner check: DEV Settings → Menubar,
verify provider title + limits without account name, tighter equal gaps in both
themes, selection and keyboard focus.

Cleanup: removed .tmp-provider-density HTML/entry (1,484 logical / 8,192 allocated
bytes); browser moved off 5174, no screenshots saved. Vite replaced superseded
dist output. Recursive project inventory found no file >=100 MiB. Retained
src-tauri/target 5.4 GiB current compiler/dependency cache per owner policy,
node_modules 176 MiB dependencies, dist 1 MiB latest frontend, release-artifacts
28 MiB published outputs, local-test-artifacts 6.6 MiB last verified local output.
Existing retention-script enforcement remains open. No installer, version or
publication; unrelated work preserved.

# Restore local dev tray visibility

2026-11-30 · Done; owner confirmed DEV/usage is visible.

Owner reported no menu-bar icon after local launch. Existing debug PID 54082
was alive, with Vite/native WebKit connected. Its recorded tray rectangle was
2252,0 / 1380×66 on the 3024px-wide built-in display, extending off screen.
Opened only the existing development process through its verified single-instance
Unix socket; no production app or Launch Services target was used. Temporary
native diagnostics confirmed tray creation and OS visibility. A fresh native
run restored a normal 237pt button / 189pt image (474 physical-pixel tray width)
and the owner explicitly confirmed that DEV/usage was visible. The underlying
cause of the transient oversized rectangle was not established; no speculative
renderer or saved preference change was made. Removed temporary instrumentation.

Final source restarted with pnpm run dev:restart; native dev build passed in
0.17s, fresh debug PID 56580, Vite HTTP 200 on 5174 and native WebKit connection.
Reopened the existing final-source dev panel through its own socket. Latest
native dev left running. No permanent runtime code change or new deliverable.
Typecheck passed; all 539 Vitest tests / 48 files passed; cargo check --offline
--locked passed. Full locked Rust rerun passed: 302 unit + 8 integration, 10
opt-in tests ignored. Initial Rust run was interrupted by dev restart; rerun
completed normally. Whitespace check passed. Credentials and saved presentation
preferences were preserved; no version, installation or release action.

Cleanup: deleted .tmp-tray-diagnostic/process.sample and its directory
(347,987 logical / 348,160 allocated bytes). Removed twelve identified synthetic
Rust test directories in the system temporary directory after tests finished:
orbilap-settings-56050, orbilap-settings-legacy-56050,
orbilap-it-userdata-56784, orbilap-account-prefs-578ffc51-13f0-410f-b167-c891364e9ba2,
orbilap-renew-6c90c5e4-0fb9-454f-90ce-b608cfbec296 and seven orbilap-profiles UUID
fixtures (b7da7a81, 793dd463, cf26dbf0, 61da7b31, aec9b80d, 20dffe09, 98c8f95e).
These reclaimed 10,575 logical / 114,688 allocated bytes; no real account homes
were removed. Project inventory found no file >=100 MiB. Retained target 5.4 GiB
current compiler/dependency cache per owner policy, dist 1 MiB latest frontend,
node_modules 176 MiB active dependencies, release-artifacts 28 MiB published
outputs, local-test-artifacts 6.6 MiB last verified local output. Existing test
artifact retention-script enforcement remains open. Unrelated work preserved.

# Owner-requested local run

2026-11-29 · Done. Ran pnpm run dev:restart. Vite HTTP 200 on port 5174;
native dev build succeeded in 0.50s and fresh target/debug/orbilap PID 54082
has an established native WebKit connection. Left independent dev running.
No source change or new deliverable; no tests rerun for process restart.
Housekeeping inventory found no file >=100 MiB and no task artifact to remove.
Retained target 5.3 GiB current compiler cache, dist 1 MiB current frontend,
local-test-artifacts 6.6 MiB prior verified output and release-artifacts 28 MiB
published outputs for their existing purposes. No cleanup required.

# Equal horizontal and vertical limit-chip gaps

2026-11-29 · Implemented; automated and synthetic live checks passed;
native visual acceptance Review.

Owner requested equal gaps in the supplied expanded-provider screenshot.
Visible faces previously had 6px horizontal spacing but 12px vertical spacing
from the transparent click targets. Shared chip group now has 12px column gap;
explicit 6px vertical target padding retains 32px faces / 44px targets and
provides the same 12px visible row gap without extra row spacing. Applied
emil-design-eng / animate: spacing only, no motion or pointer-material changes.
DESIGN documents the rule. No new test for a reversible CSS-only adjustment.

Verification: tsc --noEmit passed; all 539 Vitest tests / 48 files passed;
pnpm build and git diff --check passed. Synthetic actual UsageLimitChoices
browser fixture measured horizontal=12px and vertical=12px in dark and light,
all four targets=44px and no group overflow at 360px. Browser moved off 5174.
Production JS/CSS 861,698 → 861,699 raw bytes (+1), gzip 243,986 → 244,009 (+23).
Dev restart passed; Vite HTTP 200, served CSS contains gap: 0 12px; native dev
build succeeded in 0.47s, fresh debug PID 49539. Native WebKit connection
established before touching surfaces.css for HMR. Latest native app left running.
Native visual acceptance remains owner Review; CUA cannot safely attach the
existing debug PID without possible production launch. Owner check: DEV Settings
→ Menubar → expanded Antigravity, both themes, equal chip gaps after wrapping.

Cleanup: removed .tmp-chip-gap HTML/entry (987 logical / 8,192 allocated bytes);
no screenshot files saved. Vite replaced old dist assets. Recursive project
inventory found no file >=100 MiB. Retained current src-tauri/target 5.3 GiB
compiler/dependency cache per owner policy, node_modules 176 MiB dependencies,
dist 1 MiB latest frontend, release-artifacts 28 MiB published outputs and
local-test-artifacts 6.6 MiB last verified local output. Existing retention-script
enforcement remains open. No new installer, version, publication, dependency,
Rust, security or account behavior changes; unrelated work preserved.

# Retain provider limits across accordion toggles

2026-11-29 · Implemented; automated and synthetic live checks passed;
native visual acceptance Review.

Owner reported repeated loading when opening/closing Providers & limits.
Cause: SettingsReveal removed its outgoing content after collapse, unmounting
ProviderLimits and losing quota state; reopening issued a new read. Added
opt-in keepMounted to the shared reveal/disclosure and enabled it for provider
cards only. Content mounts lazily on first expansion, then remains current,
inert and aria-hidden when closed. Loaded results and pending reads survive
collapse; account/workspace keys still remount the limits for a changed identity.
Leaving Menubar releases the content. No global cache, persistent data or polling
change. Other disclosures retain their existing unmount behavior. Applied
emil-design-eng / animate: remove loading flicker while preserving existing
200ms reveal, keyboard/reduced-motion and static pointer material. DESIGN and
usage docs updated.

Verification: tsc --noEmit passed; full Vitest 539 tests / 48 files passed;
frontend production build and git diff --check passed. Added regressions for
Codex/Claude/Antigravity: close during pending read, finish hidden, reopen twice,
keep selected state, no loading/refetch/save; shared reveal test advances beyond
full collapse and proves lazy mount, node preservation, updated props, inert
and aria-hidden. Existing account-change, failure, busy and activation tests pass.
Production JS/CSS 861,608 → 861,698 raw bytes (+90), gzip 243,936 → 243,986 (+50).

Synthetic browser used actual WorkspaceMenuBar/styles with disposable quota
responses. Initial load appeared once. Codex reopened with two options and no
loading; switching to Antigravity loaded it once, returning to either provider
retained options with zero loading nodes. Closed content remained in DOM and
inert but absent from accessibility tree. Browser moved to about:blank, fixture
removed. No style/theme/motion changes; native visual acceptance in both themes
remains owner Review because CUA cannot safely attach the existing debug PID
without possible production launch. Owner check: DEV Settings → Menubar, open,
close and switch providers repeatedly after initial load; limits should appear
immediately and collapsed choices must not receive keyboard focus.

Dev restart passed: Vite HTTP 200 on 5174, native dev build succeeded in 0.50s,
fresh target/debug/orbilap PID 44423. Served source includes keepMounted;
established native WebKit connection verified before touching WorkspaceMenuBar
for a fresh HMR update. Latest native dev app left running.

Cleanup: removed .tmp-disclosure-check HTML/entry (1,784 logical / 8,192 allocated
bytes), no saved screenshots; Vite replaced superseded dist assets. Full project
inventory found no file >=100 MiB. Retained src-tauri/target 5.3 GiB current
compiler/dependency cache per owner policy, node_modules 176 MiB active
dependencies, dist 1 MiB latest frontend, release-artifacts 28 MiB published
outputs, local-test-artifacts 6.6 MiB previous verified local output. Existing
retention-script enforcement remains open. No installer, version, publication,
Rust, credentials, security or dependency changes. Unrelated work preserved.

# Compact limit chip refinement

2026-11-29 · Implemented; automated/synthetic browser checks passed;
native visual acceptance Review.

Owner requested further polish of Providers & limits. Applied emil-design-eng
and animate to the existing home-token surface: replace stretched nested
choice cards with content-sized pill faces, muted model text and semibold
tabular 5h / 1w periods. Removed repeated dot separator. Equal 12px body side
insets use available tray width. Visible faces are 32px high inside 44px
button targets. Unselected faces are transparent with a quiet border; selected
faces use home action fill/primary ink. Hover/press adds no background, paint
layer or scaling. Focus outlines the visible face. Existing Radix multiple
selection, full accessible names, stored keys, provider writes, busy locks
and reversible accordion motion remain. DESIGN and usage docs updated.

Verification: pnpm exec tsc --noEmit passed; pnpm exec vitest run passed all
535 tests / 48 files; pnpm build passed; git diff --check passed. Comparable
production JS/CSS 860,889 → 861,608 raw bytes (+719), gzip 243,800 → 243,936
(+136). No new dependency or Rust/security/account behavior change.

Synthetic browser QA used actual WorkspaceMenuBar/styles at 360×700 in both
themes. Choices wrap to two rows with full model names; scroller clientWidth
and scrollWidth both 294px. Measured 44px targets / 32px faces. Selected and
unselected states remain distinct; clicking, ArrowRight focus and Space
selection worked. Preview moved off 5174 before native HMR verification.
Dev restart succeeded; native dev build finished in 0.60s, fresh debug PID
42108 at src-tauri/target/debug/orbilap, Vite HTTP 200 and served source has
both model/period spans. Established native WebKit connection preceded touch
of src/surfaces.css; fresh hmr update logged at 23:39:44. Latest dev app left
running. Native visual acceptance remains owner Review: automation cannot
safely bind existing debug PID without possible production launch. Owner check:
open DEV Settings → Menubar, expand providers and inspect compact chips in
both themes, focus and reduced motion.

Cleanup: removed .tmp-chip-refine (2,136 logical / 8,192 allocated bytes);
Vite replaced previous dist assets in place. Recursive inventory found no file
>=100 MiB. Retained current src-tauri/target 5.3 GiB compiler/dependency cache
per owner policy, node_modules 176 MiB active dependencies, dist 1 MiB current
frontend, release-artifacts 28 MiB published deliverables, local-test-artifacts
6.6 MiB last verified local output. No new package, version or publication.
Existing retention-script enforcement remains open; unrelated work preserved.

# Compact limit period labels

2026-11-29 · Implemented; automated/live checks passed; native visual Review.

Owner requested 5h / 1w. Added shared compact visual period formatter and applied
to selectable badges and collapsed selected-limit badges; Monthly uses 1mo.
Preserved full accessible names/descriptions, model names, stored keys, selection
writes and existing styles/motion. Applied emil-design-eng / animate: text-only.
DESIGN updated. Browser fixture of actual UsageLimitChoices returned visible
button texts [5h, 1w] while accessibility retained 5-hour / Weekly. Removed fixture
and moved browser off 5174. No new test needed for this reversible copy change.

Typecheck passed; all 535 Vitest tests / 48 files passed; frontend build passed.
JS/CSS 860,741 → 860,889 raw bytes; gzip 243,777 → 243,800 (+23 gzip).
Dev restart passed; Vite HTTP 200; served formatter contains compact labels.
Fresh native build/process and established WebKit connection verified, then
UsageDisplayControls touched for HMR evidence. Latest native dev left running.
Actual native visual check remains owner Review; CUA cannot safely bind existing
PID without possible launch. Owner check: DEV Menubar badges show 5h / 1w.

Cleanup: removed .tmp-short-limits HTML/entry (653 logical / 8,192 allocated
bytes); Vite replaced old dist assets in place. Recursive inventory found no
file >=100 MiB. Retained current compiler cache src-tauri/target 5.3 GiB per owner
policy, node_modules 176 MiB active dependencies, dist 1 MiB verified frontend,
release-artifacts 28 MiB published deliverables and local-test-artifacts 6.6 MiB
last verified output. Existing retention-script enforcement remains open.
No installer/version/publication, Rust/security/account behavior or dependency
changes. Whitespace passed; unrelated work preserved.

# Selectable limit badge cards

2026-11-29 · Implemented; automated/synthetic browser checks passed;
native visual acceptance Review.

Owner requested all limit options as badge cards without separate titles or
checkbox marks. Expanded provider cards now contain one two-column grid of
self-contained model/period badges (Gemini · 5-hour, Claude & GPT · Weekly;
Codex 5-hour / Weekly). Removed model titles, period headers, matrix logic/CSS
and visible checkboxes. Shared SelectableBadge in UI layer reuses the approved
Radix ToggleGroup multiple primitive with aria-pressed, arrow-key focus and
Enter/Space activation. Minimum 44px targets, equal row heights and wrapping
labels fit tray width. Selected badges use home action fill / primary ink;
unselected use neutral material/edge. State changes only on selection: no
additional hover/press fill, pseudo paint or scaling. Provider card material,
local single-open accordion, collapsed summary, busy locks and first/last limit
provider writes remain. Applied emil-design-eng / animate: static choice
composition, existing reveal motion retained. DESIGN and usage docs updated.

| Before | After | Why |
| --- | --- | --- |
| Row/column titles and checkbox controls | Self-contained selectable badges | Owner requested badge-only selection |
| Checkbox mark indicates selected state | Selected fill and aria-pressed | Clear state without checkbox chrome |

Verification: pnpm exec tsc --noEmit passed; all 535 Vitest tests / 48 files
passed on final source. Affected 33 tests also passed. Updated existing selector
and assertion coverage from checkbox/checked to button/aria-pressed; retained
busy, independent model selection, defaults, duration order and provider
activation tests. Frontend build passed. JS/CSS 861,438 → 860,741 raw bytes;
gzip 243,985 → 243,777 (-208 gzip bytes). No new dependency, Rust/security/account
behavior, installer, version bump or publication.

Synthetic browser QA used actual WorkspaceMenuBar/styles at 360px in dark/light.
No DOM checkbox role or separate model/column headings remained; four buttons
had full account/model/period accessible names and aria-pressed states. Unselected
dark fill RGB 48 vs selected 232; light preview clearly distinguished selected
fill. Targets 44px or 54px for wrapped labels; scroller client/scroll 294/294.
Clicked Weekly, used ArrowLeft/Space to select and deselect the adjacent badge,
then removed the last Antigravity limit: saved providers returned to [codex].
Existing Codex summary/choices persisted. Both themes reviewed in-tool; no
screenshots saved. macOS AX describes pressed-toggle buttons as checkboxes but
DOM uses native buttons with aria-pressed and no visual checkbox mark. Preview
moved off 5174 and viewport reset; temporary source cleaned.

Final restart passed: fresh debug PID 32060 resolves exactly to this repository's
src-tauri/target/debug/orbilap; Finished dev profile 0.52s; Vite HTTP 200 on 5174.
Served choices include SelectableBadge/ToggleGroup (4 matches). Native WebKit
connection verified before touching surfaces.css for matching HMR. Latest native
dev left running; production app not targeted. Native OS pointer/reduced-motion
visual acceptance remains owner Review because safe existing-PID CUA attachment
is unavailable. Owner check: DEV Settings → Menubar → expand a provider; click
badge to select/deselect without model/column titles or checkbox marks.

Cleanup: removed .tmp-badge-choices HTML/synthetic entry (2,138 logical / 8,192
allocated bytes reclaimed), no screenshots retained. Vite replaced old dist
assets in place. Recursive inventory found no file >=100 MiB. Retained current
src-tauri/target compiler/dependency cache 5.3 GiB per explicit owner policy,
node_modules 176 MiB active dependencies, dist 1 MiB verified frontend,
release-artifacts 28 MiB published deliverables and local-test-artifacts 6.6 MiB
last verified output. Existing retention-script enforcement remains open.
Whitespace passed; unrelated work preserved. Running-summary tool unavailable.

# Reduce repetition in provider limit cards

2026-11-29 · Implemented; automated/browser checks passed; native visual Review.

Owner screenshot showed summary/status and repeated period labels alongside
editable options. Provider-card badges and No limits status now appear only
when collapsed; expanded headers retain a screen-reader-only selection summary
while showing the choices once. Shared SettingsReveal now supports semantic
span wrappers inside Button so summary collapse/body expansion use the same
reversible 200ms transition instead of an abrupt header height change. Existing
keyboard/reduced-motion immediate behavior and transparency remain.

For multiple Antigravity groups sharing the same small period set, render one
5-hour / Weekly heading row with model rows and checkbox columns. Full checkbox
names still include account/model/period, row labels remain visible, and 44px
row spacing retains existing hit areas. Groups with unmatched period sets or
one model keep flexible labeled options. Wider proportional model column allows
model names to wrap as necessary without horizontal overflow. No settings-write,
provider eligibility, first/last selection, card geometry or account changes.
Applied emil-design-eng / animate: reduce visible information, reuse shared
reversible reveal; DESIGN/usage guidance updated.

| Before | After | Why |
| --- | --- | --- |
| Summary/status repeats expanded checkbox state | Visible summary only while collapsed | Show each selection once |
| Same period labels repeated for each model | Shared period headers and aligned controls | Remove duplicate text |

Typecheck passed; all 535 Vitest tests / 48 files passed; final frontend build
passed. Extended existing Antigravity fixture with common 5-hour/Weekly windows
so its independent model writes/keyboard selection exercise matrix layout;
unequal sets elsewhere retain prior coverage. Last subsequent change only
adjusted static column ratio and final build typechecked it. JS/CSS 860,411 →
861,438 raw bytes; gzip 243,696 → 243,985 (+289 gzip). No new dependencies,
Rust/security/account behavior or installer/version/publication changes.

Synthetic browser used actual WorkspaceMenuBar/styles at 360px in both themes
with Gemini / Claude & GPT and two periods. One visible heading pair, four
independently named checkboxes, no open-card summary height (0), scroller
client/scroll both 294px. Keyboard Space selected Claude & GPT Weekly; clicking
Gemini Weekly updated its saved choice. Collapsing showed the matching badge;
Codex's collapsed 5-hour/Weekly badges remained. Light/dark screenshots reviewed
in-tool, not saved. Last CSS ratio gives model labels more room. Browser moved
off 5174, preview closed and viewport reset. Actual native pointer/reduced-motion
visual acceptance remains owner Review because safe existing-PID CUA attachment
is unavailable. Owner check: DEV Menubar; open Antigravity, verify one set of
period column titles, no repeated badges/status, close to see selected badges.

Dev restart passed: fresh PID 25521 resolves exactly to this repo's debug
executable; Finished dev profile 0.50s; Vite HTTP 200 on 5174. Served choices
contain matrix/column structure (2 matches); disclosure has span reveal (2
matches). Native WebKit PID 25588 connected before touching surfaces.css for
matching HMR. Latest dev left running; installed production not targeted.

Cleanup: removed .tmp-limit-matrix HTML/synthetic entry (2,029 logical / 8,192
allocated bytes reclaimed), no screenshots saved. Vite replaced old dist assets.
Recursive inventory found no file >=100 MiB. Retained current-use compiler cache
src-tauri/target 5.3 GiB per owner policy, node_modules 176 MiB dependencies,
dist 1 MiB verified frontend, release-artifacts 28 MiB published deliverables and
local-test-artifacts 6.6 MiB last verified output. Existing retention-script
enforcement remains open. Whitespace passed; unrelated work preserved.

# Provider cards with selected-limit badges

2026-11-29 · Implemented; automated/browser checks passed; native visual Review.

Owner explicitly approved quiet cards with actual selected-limit badges using
emil-design-eng and no hover/press background. Added shared SettingsDisclosure
provider-card variant and static neutral Badge in UI layer. Each card uses home
inset surface/group radius, 12px internal padding and 8px list spacing; removed
between-provider dividers. Header contains provider mark/name, muted active
account, wrapping neutral selected-limit badges, and the existing down/up arrow.
Badges show 5-hour / Weekly or model-qualified Carbon · Weekly, and are read-only
inside the header's single trigger. Accessible summary is comma-separated.
No limits / Automatic / Unavailable use quiet text instead of colored badges.
Card material stays constant through hover, press and expansion; header remains
transparent with no painted pseudos or scaling. Options align under identity.

Extracted the existing provider selection resolution into one function used by
badges and checkbox controls, preserving explicit choices, legacy preferences,
plan defaults and quota support rules. Quota metadata from expanded providers
is kept locally so resolved default badges persist after collapse; no eager
reads for closed providers or settings writes from expansion. Single-open
accordion, keyboard focus navigation, busy locks, first/last limit enablement,
shared reversible 200ms reveal and reduced-motion behavior remain intact.
Applied emil-design-eng and animate: approved existing inset language with
existing state-indication motion, no new library/native/security changes.
Updated current DESIGN and usage guidance. Preserved unrelated work.

| Before | After | Why |
| --- | --- | --- |
| Flat rows and trailing selection count | Quiet cards and actual limit badges below account | Owner selected this presentation |
| Summary can only say Automatic for defaults | Shared selection resolver yields matching badges once quota loads | Keep summary consistent with checkboxes |
| Dividers between provider rows | 8px card separation | Clear grouping without extra lines |

Verification: pnpm exec tsc --noEmit passed; all 535 Vitest tests / 48 files
passed; frontend build passed. Updated existing semantic assertions for saved,
disabled and model-qualified badge descriptions, plus Plus/Pro defaults matching
checked windows. Existing membership, loading/errors, sorting of limits, busy,
first/last selection and coordinated accordion tests passed. Comparable JS/CSS:
858,847 → 860,411 raw bytes; gzip 243,418 → 243,696 (+278 gzip).
No installer/version/publication requested.

Synthetic browser QA rendered actual WorkspaceMenuBar and all current styles at
360px in both themes. Reviewed cards collapsed/open with long account and two
model-qualified selections: no overflow (client/scroll 294/294 or 300/300).
Computed card material RGB 36 dark / 222 light, shared radius 16px; trigger
background transparent and both pseudo paint layers display:none. Opening
Antigravity collapsed Codex while its 5-hour/Weekly badges remained. Removing
Carbon updated badge to Argon; removing the last window showed No limits and
left saved providers [codex]. Home focused Codex; Space reopened it with both
choices preserved. Source retains explicit hover/active suppression and shared
keyboard/reduced-motion guards. OS-native pointer/reduced-motion visual acceptance
remains owner Review. Preview moved off 5174 and viewport reset before cleanup.

Final dev restart passed: fresh debug PID 21664 resolves exactly to this repo's
src-tauri/target/debug/orbilap; Finished dev profile 0.51s; Vite HTTP 200 on 5174.
Served component contains provider-card, shared selector and badges (5 matches).
Native WebKit PID 21726 connected before touching surfaces.css for matching HMR.
Latest native dev left running. CUA cannot safely attach by existing PID without
possible launch; installed production not targeted. Owner check: DEV Settings →
Menubar → Providers & limits: cards show selected-window badges, header background
does not change on hover/press, options expand inside the card.

Cleanup: removed .tmp-provider-cards synthetic entry/HTML (2,198 logical / 8,192
allocated bytes reclaimed), no screenshots saved. Vite replaced obsolete dist
assets in place. Recursive inventory found no project file >=100 MiB. Retained
current compiler/dependency cache src-tauri/target 5.3 GiB per owner policy,
node_modules 176 MiB active dependencies, dist 1 MiB current verified frontend,
release-artifacts 28 MiB published deliverables and local-test-artifacts 6.6 MiB
last verified local output. Existing retention-script enforcement remains open.
Whitespace check passed. Running-summary connector still unavailable.

# Coordinated provider accordion and closed selection summaries

2026-11-29 · Implemented; automated/synthetic browser checks passed;
native visual acceptance Review.

Owner showed collapsed provider rows and asked for a better accordion. Refined
the shared disclosure to support controlled expansion; provider list now owns
one open ID, initially its first enabled provider, and allows all closed.
Opening another provider closes the former without writing or clearing limits.
Added shared SettingsAccordion header focus handling: Up/Down wrap among enabled
headers, Home/End focus first/last, Enter/Space retain standard Button activation.
No changes to owner's Tab policy. Header displays a muted trailing 1 limit /
N limits / No limits status; Automatic is used for implicit enabled plan defaults
until configured, Unavailable for no active member. Explicit saved accountWindows
and older Codex windows are respected; disabled providers show No limits. Summary
is connected via aria-describedby. Preserve account identity, down/up arrows,
transparent hover/press layers and existing reversible reveal. Applied
emil-design-eng and animate: existing 200ms state indication, immediate keyboard/
reduced motion, no dependency or native changes. DESIGN/usage docs updated.

| Before | After | Why |
| --- | --- | --- |
| Multiple independent rows can remain open | Coordinated single-open collapsible accordion | Reduce long-list scrolling |
| Closed row hides selection state | Compact selected-limit summary | Make contribution to Menubar clear |
| Independent header activation | Arrow/Home/End navigation plus Enter/Space | Complete keyboard interaction |

Typecheck passed; final full Vitest passed 535 tests / 48 files; frontend build
passed. Updated existing multi-provider regression to assert keyboard header
focus, only one expanded, no save on disclosure, closed summary of preserved
limits, and first/last limit activation while switching panels. Existing loading,
provider membership, defaults, busy and reversible-reveal tests passed.
JS/CSS 857,705 → 858,847 raw bytes; gzip 243,048 → 243,418 (+370 gzip).
No Rust/security/account behavior, installer, version bump or publication work.

Synthetic browser rendered real WorkspaceMenuBar and current styles at 360px in
both themes. Opening Antigravity closed Codex, kept saved providers [codex], and
showed No limits. Selecting its first window changed summary to 1 limit and saved
providers [codex, antigravity]. Home focused Codex; Space opened it and restored
its checked window while Antigravity stayed collapsed with 1 limit summary.
Exactly one open disclosure, prior body aria-hidden, scroller client/scroll widths
300/300. Trigger backgrounds transparent, both paint pseudos display:none.
Screenshots reviewed in-tool, not saved; viewport reset and browser off 5174.
Native OS pointer/reduced-motion visual acceptance remains owner Review because
CUA cannot safely attach by existing PID without potential production app launch.

Dev restart passed: fresh PID 7806 resolves exactly to this repo's debug executable;
Finished dev profile 0.48s; Vite HTTP 200 on 5174. Served WorkspaceMenuBar contains
new accordion/open-state/summary fields (6 matches). Native WebKit PID 7867 had an
established connection before touching surfaces.css for matching HMR. Latest dev
left running; installed production not targeted. Owner check: DEV Menubar →
Providers & limits; switch open provider, verify selection summary, limits remain
selected and header has no hover/click fill.

Cleanup: removed .tmp-coordinated-accordion HTML/synthetic entry (2,068 logical /
8,192 allocated bytes). Vite replaced obsolete dist assets in place. Recursive
inventory found no project file >=100 MiB. Retained current-use compiler cache
src-tauri/target 5.3 GiB per owner policy, node_modules 176 MiB dependencies,
dist 1 MiB verified frontend, release-artifacts 28 MiB published deliverables and
local-test-artifacts 6.6 MiB last verified local output. Existing retention-script
enforcement work remains open. Whitespace passed; unrelated work preserved.
Running-summary connector remains unavailable in this session.

# Provider accordion arrow direction

2026-11-29 · Implemented; automated/browser checks passed; native visual Review.

Owner requested upward arrow instead of down. Provider accordion chevrons now
point down when collapsed (90deg) and up when expanded (-90deg), with existing
reversible transition and immediate keyboard/reduced-motion behavior. Scoped to
shared provider disclosure variant; other icons/interactions remain unchanged.
Applied emil-design-eng / animate: existing state indication only. DESIGN updated.

| Before | After | Why |
| --- | --- | --- |
| Right closed / down open | Down closed / up open | Owner's requested arrow direction |

Typecheck passed; all 535 Vitest tests / 48 files passed; frontend build passed.
Synthetic browser rendered the actual shared disclosure: closed transform matrix
(0,1,-1,0,0,0); after Space expanded matrix (0,-1,1,0,0,0), matching down/up.
Moved browser off 5174. Served CSS includes rotate(-90deg); Vite HTTP 200.
No Rust/security/account behavior, dependencies, installer/version/publication
changes. JS/CSS 857,546 → 857,705 raw bytes; gzip 242,965 → 243,048.

Dev restart passed; native log Finished dev profile and fresh debug process
verified, native WebKit connected before touching surfaces.css for matching HMR.
Latest native dev left running; production app not targeted. Actual native visual
acceptance remains owner Review because safe CUA attachment by existing PID is
unavailable. Owner check: DEV Menubar provider arrows point up while expanded.

Cleanup: removed .tmp-arrow HTML/entry (618 logical / 8,192 allocated bytes),
no screenshots saved. Vite replaced old dist assets. Recursive inventory found
no file >=100 MiB. Retained current src-tauri/target compiler cache 5.3 GiB per
owner policy, node_modules 176 MiB active dependencies, dist 1 MiB verified
frontend, release-artifacts 28 MiB published deliverables, local-test-artifacts
6.6 MiB last verified local output. Existing retention-script enforcement remains
open. Whitespace check passed. Unrelated work preserved.

# Provider limit accordions

2026-11-29 · Implemented; automated/synthetic browser checks passed;
native visual acceptance Review.

Owner requested accordion provider/limit controls because enable switches do
nothing until a limit is selected, with no hover/press background and smooth
motion. Replaced each provider switch with the shared SettingsDisclosure's
provider variant (Button + SettingsReveal), provider icon, live account metadata
and trailing chevron. Enabled providers start expanded; all disclosure state is
local. Opening/closing never saves preferences; quota reads occur on expansion.
First limit selection saves its windows and provider enablement atomically;
clearing the last limit removes only that provider. Preserve other providers,
account choices, duration order, legacy enabled defaults, membership boundaries,
loading/errors and busy locks. Previously disabled providers show unchecked
choices, so opening cannot silently restore saved limits. Removed obsolete
UsageProviderChoice / UsageLimitsReveal wrappers and switch-specific CSS.

Applied emil-design-eng and animate: state indication through existing 200ms
reversible grid/opacity reveal and chevron, immediate inert/aria-hidden collapse,
retained exit and interruption cancellation. Keyboard/reduced motion remain
instant. Provider trigger is transparent at rest/hover/press/open; disabled
paint layers and press scaling, retaining focus and accessible names/expansion
association. No new library, Rust/security/account changes or native permission.
DESIGN and USAGE_PREFERENCES record the current contract.

| Before | After | Why |
| --- | --- | --- |
| Provider switch couples disclosure to enablement | Independent accordion; checkbox selection owns enablement | Opening choices should not alter menu-bar content |
| Provider enabled with empty windows | First selection enables; last deselection disables | Only selected limits should display |
| Shared ghost-button hover/press paint possible | Provider trigger stays transparent | Owner requested no hover/click backgrounds |

Verification: pnpm exec tsc --noEmit passed; all 535 Vitest tests / 48 files
passed; production frontend build passed. Updated existing tests to assert no
writes on disclosure, lazy reads, last-limit disable, preservation of another
provider, keyboard Space and busy locks. Initial affected tests caught stale
switch expectations; corrected them. Integration fixture's Claude account was
not active, so changed it to an active synthetic account for limit-selection
coverage. Removed unsupported testing-library exact option; typecheck passed.
JS/CSS 856,710 → 857,546 raw bytes; gzip 242,760 → 242,965 (+205 gzip bytes).
No installer/version/publication requested; existing unrelated work preserved.

Synthetic browser preview used real WorkspaceSettings and current styles with
synthetic active Codex/Antigravity quotas. At 360px in dark/light: arrow rows,
limits and metadata fit; scroller client/scroll width both 294px. Opening inactive
Antigravity showed unchecked limits; selecting then unselecting its limit retained
Codex's checked limit. Closing hid options from accessibility immediately.
Computed trigger background rgba(0,0,0,0), both paint pseudos display:none and
transform:none. Pointer reveal transition 200ms with shared ease-out; keyboard
Space set data-keyboard=true and removed the transition (computed all/0s).
Hover/active suppression explicitly reviewed in shared CSS; actual native
pointer/reduced-motion visual acceptance remains owner Review. Browser preview
moved off 5174 and viewport reset before cleanup.

Dev restart passed: fresh PID 933 resolves exactly to this repo's debug executable;
Finished dev profile 0.51s; Vite HTTP 200 on 5174. Served WorkspaceMenuBar includes
provider disclosure and atomic enablement patch (7 matching lines). Native WebKit
connected before touching surfaces.css for matching HMR evidence. Latest native
dev left running; installed production not targeted. CUA cannot attach safely by
existing PID without potential launch. Owner check: DEV Settings → Menubar;
provider arrows reveal limits, no header hover/press fill, first/last checkbox
controls menu-bar display independently of expansion.

Cleanup: removed .tmp-provider-accordion HTML/synthetic entry (2,440 logical /
8,192 allocated bytes reclaimed), no screenshots saved. Vite replaced old dist
assets in place. Recursive inventory found no file >=100 MiB. Retained current
compiler/dependency cache src-tauri/target 5.3 GiB per owner policy, node_modules
176 MiB active dependencies, dist 1 MiB verified frontend, release-artifacts
28 MiB published deliverables and local-test-artifacts 6.6 MiB last verified
local output. Existing retention-script enforcement remains open. Whitespace
check passed. Running-summary connector was unavailable on resumed work.

# Always enable reset updates

2026-11-29 · Implemented; automated/browser checks passed; native visual Review.

Owner requested removal of Show reset updates and automatic display. Removed
the complete visibility row/section/help from Usage. WorkspaceAccounts always
mounts its single provider reset notice when profiles are loaded; legacy false
showCodexResets values no longer suppress it. Predictions were already always
included. Retained saved fields for file/IPC compatibility, documented them as
legacy, and preserved other settings writes. No Rust migration needed. Kept the
existing Usage divider between display direction and automatic switching.
Live/stale-data rules, polling cadence and per-announcement dismissal remain.
Applied emil-design-eng / animate: reuse existing controls and home notice;
no new motion. DESIGN and USAGE_PREFERENCES now describe current behavior.

| Before | After | Why |
| --- | --- | --- |
| Reset visibility switch can hide the provider notice | No switch; notice always enabled, including legacy false values | Owner requested automatic display |

Typecheck passed; all 535 Vitest tests / 48 files passed; frontend build passed.
Updated the existing WorkspaceAccounts regression to retain the visible single
notice after legacy visibility becomes false. Existing settings/application
save coverage now exercises auto-switch; legacy field preservation and failed
usage-save tests remain. CodexResetNotice coverage retains live/stale prediction
and dismissal checks. No new dependencies or Rust/security/account changes.
JS/CSS 857,054 → 856,710 raw bytes; gzip 242,900 → 242,760. No installer,
version bump or publication requested.

Synthetic browser preview of actual WorkspaceSettings in both themes confirmed
Usage contains display direction and both switching sections, with no reset
visibility control (count 0); initial fields were false. Moved browser off 5174.
Native CUA cannot attach safely to existing PID without possible launch, so
actual tray visual acceptance remains owner Review. Owner check: DEV Usage has
no Show reset updates; home still displays fresh live reset announcements or
predictions when available, including after previously disabling visibility.

Dev restart passed: fresh native PID 91160 resolves exactly to this repo's debug
executable; Finished dev profile 0.51s; Vite HTTP 200 on 5174. Served Settings has
no removed copy; served WorkspaceAccounts no longer gates by saved visibility.
Native WebKit connected before touching WorkspaceSettings.tsx for matching HMR.
Latest dev left running; installed production app never targeted.

Cleanup: removed .tmp-always-reset (1,205 logical / 8,192 allocated bytes),
including synthetic entry/HTML. Vite replaced old dist assets in place.
Recursive inventory found no project file >=100 MiB. Retained current-use
src-tauri/target compiler cache 5.3 GiB per owner policy, node_modules 176 MiB
active dependencies, dist 1 MiB verified frontend, release-artifacts 28 MiB
published deliverables and local-test-artifacts 6.6 MiB last verified output.
Existing retention-script enforcement remains open. Whitespace check passed;
unrelated changes preserved.

# Symmetric last-provider and Limit colors padding

2026-11-29 · Implemented; automated/browser checks passed; native visual Review.

Owner screenshot showed Antigravity and Limit colors with unequal vertical
space. The provider-list wrapper added 16px below the last provider, while
provider and ordinary switch rows used different insets. Removed only the
provider-list bottom inset (kept 16px heading top inset) and unified Menubar
switch/provider rows to 12px block padding and 48px minimum height. Shared
control shapes, typography, hit targets, theme and pointer/reduced-motion rules
remain. Applied emil-design-eng / animate: static shared spacing correction.
DESIGN records this correction, superseding earlier provider/footer insets.

| Before | After | Why |
| --- | --- | --- |
| Antigravity gets extra 16px below; footer/provider padding differs | No wrapper bottom gap; equal 12px row insets | Symmetric spacing against the divider |

Typecheck passed; full Vitest passed 535 tests / 48 files; frontend build passed.
JS/CSS 857,037 → 857,054 raw bytes; gzip 242,841 → 242,900. No Rust/security/
account behavior, new dependencies, installer/version/publication changes.
Browser fixture rendered actual WorkspaceSettings and styles with synthetic
Antigravity account, provider off. Measured in both themes: provider switch
12px above/12px below, Limit colors text 12px above/12px below, provider-list
bottom padding 0. No new implementation-mirroring tests. Browser moved off
5174 and viewport reset before cleanup.

Dev restart passed: fresh debug PID 83606 resolves exactly to this repo's
executable; Finished dev profile 0.50s, Vite HTTP 200 on 5174. Served CSS has
new insets. Native WebKit PID 83726 connected before touching surfaces.css for
matching HMR evidence. Latest native dev left running. Native visual check
remains owner Review because CUA cannot attach safely to existing PID without
potential app launch. Production app never targeted. Owner check: DEV Settings
→ Menubar, scroll to Antigravity/Limit colors and compare both sides of divider.

Cleanup: removed .tmp-row-padding preview (1,226 logical / 8,192 allocated
bytes reclaimed); no screenshots saved. Vite replaced old dist assets in place.
Recursive inventory found no file >=100 MiB. Retained src-tauri/target 5.3 GiB
current compiler cache per explicit owner policy, node_modules 176 MiB active
dependencies, dist 1 MiB verified frontend, release-artifacts 28 MiB published
deliverables and local-test-artifacts 6.6 MiB last verified local output. Existing
retention-script enforcement work remains open. Whitespace check passed;
unrelated work preserved.

# Remove Codex resets heading

2026-11-29 · Implemented; automated/live-source checks passed; native visual Review.

Removed the visible Codex resets h3 per owner request. Retained the Show reset
updates switch, help, section named Codex reset updates for accessibility, and
existing divider before the two switching sections. Reused emil-design-eng /
animate rules: static copy reduction, no control/motion changes. DESIGN updated.

| Before | After | Why |
| --- | --- | --- |
| Codex resets heading above the switch | Switch and explanation only | Remove redundant title as requested |

Typecheck passed; all 535 Vitest tests / 48 files passed; production frontend
build passed. JS/CSS 857,149 → 857,037 raw bytes; gzip 242,911 → 242,841.
No Rust, security/account behavior, dependency or release changes. No new test
needed for a reversible heading deletion. Plain browser AX loaded the current
app with expected missing-Tauri-IPC error, then moved off 5174. Served source
contains the new accessible section name and no visible heading. Native UI
verification unavailable because CUA cannot safely attach to existing PID;
owner check: DEV Settings → Usage, Show reset updates has no preceding title.

Restart passed: fresh PID 80135 resolves exactly to the repo's debug executable;
Finished dev profile 0.52s; Vite HTTP 200 on 5174. Native WebKit PID 80228 had an
established connection before touching WorkspaceSettings.tsx for HMR. Latest dev
left running. Native visual check remains Review; production app never targeted.

Housekeeping: no temporary files created, no file >=100 MiB in recursive project
inventory. Vite replaced prior dist assets in place; no extra reclaimed bytes
claimed. Retained active src-tauri/target compiler cache 5.3 GiB per owner policy,
node_modules 176 MiB dependencies, dist 1 MiB current verified frontend,
release-artifacts 28 MiB published deliverables and local-test-artifacts 6.6 MiB
last verified local output. Existing retention-script enforcement remains open.
Whitespace check passed; unrelated work preserved.

# Separate reset updates from automatic switching

2026-11-29 · Implemented; automated/browser checks passed; native visual Review.

Owner requested a divider between Show reset updates and the next two sections.
Added one shared settings-divider after the Codex resets section, before Codex
and Antigravity auto-switch sections. Both remain together after the divider.
Uses the shared theme divider color and equal 16px margins. Applied the current
emil-design-eng / animate rules: static grouping, no new motion or controls.
Current design guide records this addition; unrelated changes preserved.

| Before | After | Why |
| --- | --- | --- |
| Reset and switching cards follow without a divider | One divider after reset updates | Distinguish reset information from switching behavior |

Typecheck passed; Vitest 535 tests / 48 files passed; production frontend build
passed. JS/CSS 857,022 → 857,149 raw bytes; gzip 242,905 → 242,911 (+6 gzip).
No Rust/security/account behavior changes, new dependencies or tests for this
static separator. No installer/version/publication requested.
Browser preview rendered real WorkspaceSettings with synthetic state at 360px:
exactly one separator, previous section Codex resets and next Automatic switching;
16px top/bottom margins in both themes; divider RGB 51 dark / 200 light.
Preview screenshots reviewed without saving. Removed fixture and moved browser
off 5174; viewport reset. Native tray visual acceptance remains owner Review
because CUA cannot safely attach to an existing PID without potential launch.
Owner check: DEV tray → Settings → Usage: divider follows reset updates and
precedes both auto-switch sections.

Dev restart passed: fresh PID 76123 resolves exactly to this repository's debug
executable; Finished dev profile 0.49s; Vite HTTP 200 on 5174. Served component
contains usage-section-divider. Native WebKit PID 76270 connected before touching
surfaces.css for matching HMR evidence. Latest dev remains running; production
app not targeted.

Cleanup: removed .tmp-usage-divider (1,160 logical / 8,192 allocated bytes),
including disposable preview entry/HTML. Vite replaced old dist assets in place.
No project file >=100 MiB in recursive inventory. Retained current-use compiler
cache src-tauri/target 5.3 GiB per owner policy, node_modules 176 MiB active
dependencies, dist 1 MiB latest verified frontend, release-artifacts 28 MiB
published deliverables and local-test-artifacts 6.6 MiB last verified output.
Existing general retention-script enforcement work remains open. Whitespace
check passed.

# Consistent text hierarchy across Settings tabs

2026-11-29 · Implemented; automated and synthetic browser checks passed;
native visual acceptance Review.

Owner supplied screenshots showing inconsistent headings, labels, weights and
colors between General, Usage and Menubar, and requested emil-design-eng.
Defined settings-scoped shared typography tokens and semantic section-title
class in the shared system. Applied to all four tabs including Updates and
the Keyboard shortcut heading. Section headings: 12px/600 primary; option
names and visual-choice/checkbox labels: 13px/500 primary; descriptions,
notes, metadata and update version/status: 12px/400 muted. Leading 1.5,
tracking 0; section headings aligned with content via zero inline margins.
Checked checkbox text no longer gets 650 weight; marks and selected tint remain.
Display format is an h3 with the original accessible group association. Dialog
heading, preview numerals, buttons and navigation retain their established roles.
Error colors and disabled behavior remain. Wording already follows sentence
case; essential toggle explanations remain visible and app-logo help stays absent.
Applied emil-design-eng and animate: static shared type correction, no new motion.

| Before | After | Why |
| --- | --- | --- |
| General heading 13/600 primary vs Usage 11/500 muted | Section titles 12/600 primary everywhere | Match semantic importance |
| Choice labels 11–13px / 500–650 | Labels 13/500 primary including checked choices | Consistent emphasis independent of selection |
| Different help sizes/leading and heading insets | Help 12/400 muted, leading 1.5, aligned headings | Predictable reading hierarchy |

Typecheck passed; full Vitest 535 tests / 48 files passed; final frontend build
passed after the final CSS-only wrapping refinement. No new tests added for this
reversible type change. Comparable JS/CSS: 855,288 → 857,022 bytes raw;
gzip 242,612 → 242,905 (+293 gzip bytes). Existing dependencies unchanged.
No Rust/security/account changes, installer, version bump or publication.

Browser QA used actual SettingsModal and current styles with disposable
synthetic IPC/accounts. At 360px in both themes, inspected all four tabs and
computed styles: every section title 12/600/18px, option label 13/500/19.5px,
description 12/400/18px. Dark primary/muted RGB 242/163 gray, light 36/96 gray.
Scroll width equaled client width in all tabs (294 or 300px), no horizontal
scrollbar. Checked/unchecked labels shared weight; Weekly checkbox save passed.
Initial larger format labels split Percentages; adjusted shared format-card
padding to 6px horizontally and wrap only between words. Final light preview
showed Percentages on one line, other labels wrap at spaces. Existing focus,
keyboard/reduced-motion CSS retained; native OS states remain owner Review.

Final restart passed: fresh debug PID 62377 resolves exactly to this repo's
src-tauri/target/debug/orbilap; Finished dev profile 0.47s; Vite HTTP 200 on 5174.
Served CSS has new text tokens and served SettingsModal has title classes.
Preview moved off 5174 and viewport reset; native WebKit PID 62477 connected
before touching orbilap.css for matching HMR. Latest dev app left running.
CUA cannot safely attach to existing native PID without potential launch;
production app not targeted. Owner check: DEV Settings → all four tabs; headings,
option names and explanations should retain the same visual role across tabs.

Housekeeping: removed .tmp-settings-type HTML and synthetic entry (1,991 logical
bytes / 8,192 allocated bytes reclaimed); no screenshots saved. Vite replaced
old dist assets. Recursive inventory found no project file >=100 MiB. Retained
src-tauri/target 5.3 GiB current compiler/dependency cache per explicit policy,
node_modules 176 MiB active dependencies, dist 1 MiB verified frontend,
release-artifacts 28 MiB published deliverables and local-test-artifacts 6.6 MiB
last verified local output. Existing retention-script enforcement remains open
work, not claimed fixed. Whitespace check passed. Preserved unrelated work.

# Symmetric Menubar padding and no horizontal scrolling

2026-11-29 · Implemented; automated and synthetic browser checks passed;
native visual acceptance Review.

Owner's screenshot showed unequal item edges and a horizontal scrollbar.
Root cause of overflow: shared Switch's transparent ::before hit target extends
3px horizontally, beyond the settings scroller's previous 2px inset. Settings
now owns equal 4px scroller padding and overflow-x:hidden, keeping vertical auto
scroll and the existing switch hit target/focus ring. Measured width now equals
scrollWidth (352/352 at 450px viewport; 294/294 at 360px), previously 352/353.

Removed additive settings-flow gaps around switch groups: rows meet dividers
with their own equal 6px top/bottom padding and shared 48px minimum height.
Preview/format and provider blocks own 16px spacing. This supersedes the prior
16px gaps around every nested child, which added excess space above/below edge
rows. Format cards have 12px top/bottom padding and centered content instead of
12px/10px. Applied emil-design-eng and animate: static layout/overflow correction,
existing geometry, semantics, themes and interaction motion preserved.

| Before | After | Why |
| --- | --- | --- |
| Edge rows inherit an extra 16px gap beside dividers | Rows meet dividers directly | Match vertical spacing across switch items |
| Format padding 12px / 10px | 12px / 12px centered | Symmetric contents |
| 3px hit slop exceeds 2px scroll inset | 4px inset and no horizontal scrolling | Preserve targets without horizontal scrollbar |

Typecheck passed; full Vitest passed 535 tests / 48 files; final production
frontend build passed. Final CSS adjustment after tests only changed static
spacing; final build typechecked it. JS/CSS 854,979 → 855,288 raw bytes;
gzip 242,551 → 242,612 (+61 gzip bytes). No new dependency, Rust, account/security
behavior, installer, version bump or publication.

Synthetic browser preview used real SettingsModal and current component/styles
with disposable account/quota IPC only. Dark 450px screenshot and light 360px
layout checked; format padding 12/12, switch padding 6/6, no horizontal overflow,
vertical scrolling retained. Pointer format selection and master-off passed;
keyboard/reduced-motion rules retained unchanged. Preview moved off 5174 and
viewport reset. Native CUA cannot safely bind existing PID without possible app
launch, so final native tray visual acceptance in both themes and OS reduced
motion remains owner Review. Owner check: DEV tray → Menubar; compare row edges
against dividers, scroll vertically and confirm no bottom horizontal scrollbar.

Dev restart passed: fresh debug PID 58563 uses this repo's exact executable;
Finished dev profile 0.59s and Vite HTTP 200 on 5174. Served CSS contains new
scroller rule. Native connection/HMR evidence checked before handoff. Latest
native dev app left running; production app not targeted.

Cleanup: removed .tmp-menubar-qa entry/HTML (1,868 logical / 8,192 allocated
bytes reclaimed). Production build replaced obsolete dist assets in place.
Recursive inventory found no project file >=100 MiB. Retained active Cargo
compiler/dependency cache src-tauri/target 5.3 GiB per explicit owner policy;
node_modules 176 MiB active dependencies; dist 1 MiB latest verified frontend;
release-artifacts 28 MiB published deliverables; local-test-artifacts 6.6 MiB
last verified output. General retention script enforcement remains existing open
work. No extra evidence or mock assets retained. Whitespace check passed.

# Menubar spacing and labels

2026-11-29 · Implemented and automated/browser checks passed;
native visual acceptance Review.

Owner requested removal of Show app logo help, consistent spacing and the
Menubar tab name, using emil-design-eng. Removed that description and its
aria-describedby reference; switch name and behavior remain. Renamed Display
to Menubar and updated existing application test queries. Shared settings-flow
uses 16px block/divider gaps and settings-flow-heading uses 8px heading/content
gaps. Removed additive divider/preview/heading margins; provider limits use an
8px bottom inset. Retained shared control geometry, provider rows, both themes,
focus and existing reveal/reduced-motion rules. Applied emil-design-eng and
animate: static rhythm correction with no new motion. Current DESIGN records
these patterns and supersedes prior logo-help retention.

| Before | After | Why |
| --- | --- | --- |
| Display tab and app-logo explanation | Menubar and label-only logo switch | Owner's requested naming and copy |
| Accumulated margins at nested boundaries | Shared 16px block / 8px heading gaps | One spacing rhythm |

Typecheck passed; all 535 Vitest tests / 48 files passed. Initial full suite
found four stale Display-tab queries in App tests; updated those existing
expectations, then reran successfully. Production frontend build passed.
Matched current JS/CSS: 855,029 → 854,979 raw bytes; gzip 242,607 → 242,551.
No dependencies, Rust/security/account behavior or release/version changes.

Browser QA used actual SettingsModal/WorkspaceSettings/WorkspaceMenuBar and
all current styles, with synthetic account/quota IPC only. Reviewed light/dark
at 360px viewport: all three nested block gaps computed to 16px, both heading
gaps to 8px; no page overflow; logo explanation absent. Pointer format selection,
arrow focus + Space selection and master-off hiding its dependents passed.
Initial QA mock replaced full workspace with a partial patch and caused a map
error; fixed the mock to merge patches and reran interactions successfully.
No production code defect inferred from that fixture error. Removed the mock
and temporary preview; moved browser off 5174 and reset viewport.

Dev restart passed. Fresh native PID 56206 resolves exactly to this repo's
src-tauri/target/debug/orbilap; Finished dev profile 0.15s; Vite HTTP 200.
Served source contains Menubar and settings-flow. Native WebKit PID 56268 had
established 5174 connections before touching loaded App.tsx for HMR delivery.
Native UI checks at tray width, both themes and OS reduced motion remain owner
Review because CUA cannot safely bind by existing PID without potential launch.
Owner check: DEV tray → Settings → Menubar; confirm spacing and logo row.
Latest native dev left running; installed production app was never targeted.

Cleanup: removed identified .tmp-menubar-qa (2,135 logical / 8,192 allocated
bytes), including mock entry and HTML. Vite replaced old dist assets in place.
No project-owned file >=100 MiB in recursive inventory. Retained current-use
Cargo dependency/incremental cache src-tauri/target 5.3 GiB per owner policy;
node_modules 176 MiB active dependencies; dist 1 MiB verified frontend;
release-artifacts 28 MiB published deliverables; local-test-artifacts 6.6 MiB
last verified local output. No installer/package generated. General retention
script enforcement remains existing open work. Whitespace check passed.

# Restore essential Settings explanations

2026-11-29 · Owner correction implemented; automated checks passed;
native visual acceptance Review.

The owner clarified that only unnecessary copy should be removed. Restored
visible setting-desc text and accessible description associations for reset
announcements/predictions, Codex and Antigravity automatic switching, Limit
colors (15% threshold) and the app-logo fallback. Reset copy now explains both
announcements and predictions concisely. Kept redundant master-off/provider
instructions removed and retained short conditional rotation/reopen notes.
This supersedes the excessive reduction in the earlier Compact Settings copy
entry. No new controls, geometry, motion, settings behavior or dependencies.
Applied emil-design-eng and animate; reused the current home design system.

| Before | After | Why |
| --- | --- | --- |
| Important toggle explanations removed or screen-reader-only | Short visible explanations restored | Preserve understanding while reducing repetition |

Verification: pnpm exec tsc --noEmit passed; pnpm exec vitest run passed
535 tests / 48 files; pnpm build passed. Current JS/CSS 855,029 bytes raw,
242,607 gzip; versus the prior flat-menu task's recorded matched build
854,859 / 242,534, +170 raw / +73 gzip bytes for restored help. Build output
replaced in place; no extra baseline retained. No Rust or security/account
behavior changed, and no installer/version/publication requested.

Dev restart passed; fresh PID 50844 resolves to this repository's exact debug
executable; Finished dev profile in 0.49s; Vite HTTP 200 on 5174. Served source
contains all three restored usage descriptions and the logo fallback. Browser
AX showed the expected missing-Tauri-IPC state, then moved to about:blank.
Native WebKit PID 50890 had established connections before touching loaded
App.tsx; fresh HMR update confirmed. Latest native dev remains running.
CUA cannot safely attach by existing PID without possible app launch, so visual
tray checks in both themes, pointer/keyboard/reduced motion remain owner Review.
Owner check: DEV Settings → Usage / Display; important toggle help is visible
again while redundant instructions stay absent.

Housekeeping: recursive inventory found no file >=100 MiB. Retained active
Cargo dependency/incremental cache 5.3 GiB under src-tauri/target (explicit owner
policy), node_modules 176 MiB active dependencies, dist 1 MiB current frontend,
release-artifacts 28 MiB published deliverables and local-test-artifacts 6.6 MiB
last verified local test. No temporary artifacts created; obsolete dist assets
were replaced by Vite. No separate cleanup/reclaimed bytes claimed. Concurrent
menu-bar QA preview from prior record is now removed by its owning task. Existing
open retention-script enforcement work remains open. Whitespace check passed.

# Flat Menu bar settings and visual format selection

2026-11-29 · Implemented and verified; native visual acceptance Review.

Owner requested a continuous Menu bar settings surface with dividers and actual
format shapes in place of visible radio marks. Removed the Appearance disclosure,
nested section cards and settings-group wrappers. Shared settings-divider separates
enablement, preview/format, logo/initial switches, providers/limits and warning colors.
Three equal visual choices reuse the existing menubar-style control and timeline,
percentage and progress samples. Accessible single-choice semantics/descriptions,
arrow navigation, Space activation, save locks and persistent focus remain. Shared
choice focus/busy styles and immediate keyboard/reduced-motion behavior live in the
shared stylesheet. Provider limit reveal and persistence behavior stay unchanged.
Updated existing settings tests for always-visible controls and busy format clicks.
Applied local emil-design-eng and animate; reused the approved home controls,
theme tokens and reversible provider reveal, without a new animation/dependency.
Updated the current system in docs/DESIGN.md; earlier disclosure rules superseded.

| Before | After | Why |
| --- | --- | --- |
| Separate inset sections and a closed Appearance disclosure | One flow with shared dividers | Owner requested continuous settings |
| Text radio rows | Three previews selected directly without radio dots | Show the actual menu bar format |

Verification: pnpm exec tsc --noEmit and pnpm build passed. Full Vitest passed
535 tests / 48 files after component/test changes; the last subsequent change
only tightened CSS pointer guards, and pnpm build typechecked it successfully.
The initial typecheck identified the now-unused fireEvent test import; removed it
and reran successfully. Existing tests cover keyboard selection, independent
settings writes, saved selections, provider limits and the disabled master state.
No Rust/account/security contract change in this task; those suites were not
rerun (their results for the preceding Floating removal remain in its record).

Browser visual QA used an isolated production preview of the real components
and CSS with synthetic account/quota IPC only, temporarily served on the existing
5174 server. Reviewed light/dark at actual 360px container width: each format
104px, no overflow and no circular marks. Click selected Progress bars, arrows
moved focus, and master-off hid dependent controls. Fixed a duplicate divider
before Limit colors; DOM confirmed next-row border is 0px. Shared focus outline
was visible. Keyboard activation and busy-save rejection passed in Vitest.
Reduced-motion guards reviewed in source; native OS reduced-motion behavior
still needs owner visual acceptance. Preview build initially needed package-based
config imports and the existing Tailwind plugin; corrected the temporary config.
The preview and its mock bridge were removed before normal production build.

Comparable normal production JS/CSS with identical dependencies/config:
855,537 → 854,859 raw bytes (-678); gzip 242,895 → 242,534 (-361 bytes).
No installer/version/publication requested or produced. Existing work preserved.

Final dev restart succeeded. Vite returned HTTP 200 on 5174; served source
contains menubar-format-sample. Native build Finished dev profile; fresh debug
PID 47429 resolves exactly to this repository's src-tauri/target/debug/orbilap.
Plain browser current app showed expected missing-Tauri-IPC empty state.
After moving previews to about:blank, native WebKit PID 47498 had an established
5174 connection before touching WorkspaceMenuBar.tsx; fresh matching HMR update
confirmed. Latest native dev app left running. CUA cannot bind safely by existing
PID, so native settings visual checks in both themes/pointer/reduced motion remain
Review. Owner check: DEV tray → Settings → Display: all Menu bar options appear
in one continuous flow; click a format's preview to change it, with no radio dot.

Cleanup: removed public/__menubar-qa (565,732 bytes) and
/tmp/orbilap-menubar-flat (8,194 logical bytes, 36,864 allocated bytes),
including preview entry/config, transient logs and baseline metrics. No project
file >=100 MB. Retained generated aggregates: current Cargo dependency/incremental
cache 5.3 GB per explicit owner policy; node_modules 176 MB active dependencies;
dist ~1 MB latest verified frontend; release-artifacts ~28 MB published required
two-platform deliverables; local-test-artifacts ~6.6 MB last verified prior local
installer, not a package of this UI change. No duplicate app/staging output found.
Frontend build replaces the stable dist output; two successful changed-input runs
did not accumulate versioned outputs. Broader retention-script enforcement remains
existing open work, not claimed as implemented here. Whitespace check passed.

# Compact Settings copy

2026-11-29 · Implemented; automated verification passed; native visual acceptance Review.

Owner requested less text throughout Settings. Removed the two redundant
auto-switch descriptions and off/empty-provider instructions. Prediction
uncertainty, the 15% warning threshold and app-logo fallback remain accessible
screen-reader descriptions instead of visible secondary lines. Shortened the
conditional account requirement, Codex running-thread confirmation and
Antigravity reopen notes. General and Updates already use compact rows. Reused
existing home controls and semantics; no geometry, theme or motion changes.
Applied emil-design-eng and animate (static copy reduction, no new motion).
Updated the existing empty-provider expectation; no new implementation-mirroring
tests. Preserved all pre-existing unrelated changes.

Acceptance: Settings shows labels and preview choices without repeated switch
explanations; essential conditional recovery guidance and accessible names remain.
Typecheck passed (`pnpm exec tsc --noEmit`), Vitest passed (535 tests / 48 files),
and production frontend build passed. Matched same-dependency production JS/CSS:
854,738 → 854,247 bytes raw; gzip 242,656 → 242,470 bytes. Vite replaces old assets
in place; no extra baseline bundle retained. No Rust/security/account behavior
changed and no release or local installer requested.

`pnpm run dev:restart` passed. Fresh native debug PID 45804 resolves to this repo's
src-tauri/target/debug/orbilap; native log Finished dev profile (0.50s); Vite HTTP
200 on 5174. Served WorkspaceSettings contained both new short strings (2
matches), WorkspaceMenuBar contained sr-only descriptions (4 matches). Browser
AX showed the expected missing-Tauri-IPC state, then preview navigated off 5174.
Native WebKit PID 45858 had established 5174 connections. Settings was not
loaded in the current native view, so touching WorkspaceSettings.tsx did not
produce an HMR update; touching the loaded App.tsx verified HMR delivery instead. CUA cannot attach
by existing PID without possible app launch, so native visual checks at tray
width in both themes, pointer/keyboard/reduced-motion states remain Review.
Owner verification: DEV tray → Settings → Usage / Display; verify compact rows,
provider choices and toggles. Latest native dev remains running.

Housekeeping: no project-owned file >=100 MiB in final recursive inventory.
Retained current-use Rust compiler cache 5.3 GiB (debug 2.2 GiB, release 2.5 GiB,
host architecture 635 MiB), active node_modules 176 MiB, current dist 1.6 MiB,
published release-artifacts 28 MiB and last verified local-test-artifacts 6.6 MiB.
No standalone temporary artifacts created, no additional reclaimed bytes claimed.
public/__menubar-qa appeared during this task (21:22, 560 KiB; generated copy in
dist 612 KiB); provenance is concurrent/unrelated active work, preserved rather
than deleting another task's preview. Remove source preview and copied output
when its owning QA task finishes. General retention-script enforcement remains
existing open work, not implemented by this copy change. Whitespace check passed.

# Remove Floating usage entirely

2026-11-29 · Implemented and automated checks passed; native visual acceptance Review.

Owner decision: remove the complete Floating usage feature. Removed its React
surface/preview/settings/tests/CSS and hash entry, Rust service/window lifecycle,
position handling, IPC commands/events/capability, monitor eligibility/projection,
preview environment switch, settings types/defaults/reset payload and obsolete
single-choice branch. Display now contains Menu bar only. Native invoke dispatch
remains main-window-only. Existing private settings compaction drops legacy
floatingUsage, covered by the legacy-file regression; accounts and other settings
retain the existing writer and migration path. Updated IPC contract expectations,
settings tests, AGENTS and current design/usage guidance. Historical release notes
and security evidence remain historical. Preserved unrelated pre-existing work.
Applied local emil-design-eng and animate: existing tray controls and reveal
behavior retained; no new controls, animation or styling. Existing approved stack.

| Before | After | Why |
| --- | --- | --- |
| Display included Floating, orb preview and service selectors | Menu bar section only | Owner requested complete feature removal |
| Separate quota window and read-only commands | Main panel only; non-main invokes rejected | Remove the entire feature boundary |

Verification: pnpm exec tsc --noEmit passed. Full Vitest: 535 tests / 48 files
passed after final frontend changes. pnpm build passed, including typecheck.
Cargo check --offline --locked passed with no warnings; cargo test --offline
--locked passed (302 library + 8 integration tests, subprocess test passed;
10 pre-existing ignored tests). pnpm run test:security passed (24 tests).
pnpm run security:check passed against final source for Apple Silicon and Intel:
no known npm vulnerabilities, redacted secret scan and resolved macOS Rust audits
passed. Existing other-target Rust advisories/yanked/unmaintained packages are
reported by the gate; no publication or new version in this task. One intervening
security rerun ended during dev restart; a final complete rerun passed. Reviewed
removed webview capability and native command boundary per docs/SECURITY.md.
No live account mutations, OAuth/import, updater installation or release-package
verification was exercised for this removal.

Comparable frontend production builds: same current dependencies/config/sorter,
restoring affected frontend files from HEAD for the feature baseline. JS/CSS
866,167 → 855,537 bytes raw; gzip 247,197 → 242,895 bytes (-4,302 bytes).
Baseline uses committed Floating UI, not the owner's prior uncommitted UI edits.

Dev restart passed; latest debug PID 39593 uses this repository's exact
src-tauri/target/debug/orbilap. Native build Finished dev profile, Vite HTTP 200
on 5174. Served WorkspaceSettings has Menu bar and no floatingSettings. Browser
AX loaded the current app and showed expected missing-Tauri-IPC state. Preview
moved to about:blank before native HMR check: WebKit PID 39643 had an established
5174 connection; touch WorkspaceSettings produced a fresh matching HMR update.
Latest native dev app left running. CUA cannot attach to existing PID without
potential app launch; did not target production. Native visual checks at tray
width, both themes, keyboard/pointer/reduced-motion remain owner Review.
Owner check: open DEV tray → Settings → Display; only Menu bar remains and no
floating orb appears. Menu bar usage and its provider/limit controls should work.

Housekeeping: removed /tmp/orbilap-remove-floating, including isolated baseline,
outputs and transient logs/scripts (8,399,976 logical bytes; 9,084,928 allocated
bytes reclaimed). No project file >=100 MB in final inventory. Generated totals:
current Rust compiler cache approximately 5.3 GB (debug 2.2 GB, release 2.5 GB,
host architecture 635 MB), retained per explicit current-use cache policy;
node_modules active dependencies; dist current verified frontend ~1 MB;
release-artifacts ~28 MB retained published two-architecture deliverables;
local-test-artifacts ~6.6 MB retained last verified same-version local test output
from the prior task, not a package of this removal. No duplicate app verification
copies or obsolete packages found. No installer requested or produced. General
retention-script enforcement remains existing open work; this task does not claim
to implement it. Whitespace check passed.

# Prioritize Plus grace access in expiry sorting

2026-11-29 · Implemented; native visual acceptance Review.

Owner acceptance: when Subscription expiry is selected, ChatGPT Plus accounts
already in their extra payment-grace week appear before regular subscriptions,
even when a regular subscription has an earlier displayed deadline. Keep the
priority in either direction, and sort deadlines within each group. Use existing
provider billing evidence, never infer a grace week from token or guessed dates.
Exclude provider-confirmed expired accounts and ended/unknown grace deadlines
from this priority. Other sort modes retain their existing behavior.

Changed the shared account sorter; added regressions for the screenshot's
regular-soon / grace-soon / grace-later case, reversed ordering, stable ties,
unknown dates, ended access, other plans/providers and grace-end boundary.
Applied emil-design-eng and animate (installed local skills): reuse existing
home controls and list motion. No persistence, provider request, credential,
Rust, dependency or release changes. Pre-existing workspace changes preserved.

TypeScript passed; full Vitest suite passed (553 tests / 49 files, exit 0),
including 11 sorter tests. Production build passed. Comparable Vite builds used
the same current source/dependencies except the sorter baseline loaded from HEAD:
JS/CSS gzip 247,823 → 247,913 bytes (+90 bytes). Whitespace check passed.
An initial typecheck found the existing test ID helper was too narrowly typed
for null-subscription fixtures; generalized that helper and reran successfully.
The first full test attempt was interrupted by a dev restart; the complete
subsequent run passed.

Cleanup: removed /tmp/orbilap-expiry-qa (953,797 logical bytes), containing
only the temporary production baseline. Existing superseded target outputs were
removed concurrently by the owner's storage-cleanup chat; they are not claimed
as removals by this task. Subsequent project inventory found no file >=100 MB.
At that snapshot target was 1.6 GB (current debug compiler output under active
verification), node_modules 176 MB (active dependencies), dist 1 MB (current
verified frontend), release-artifacts 28 MB (existing verified deliverables).
Preserved active builds; no unrelated cleanup or signing/account-data changes.
Full retention-script enforcement is open work in the concurrent cleanup task;
this sorting change does not claim it as implemented.

Final dev restart passed: Finished dev profile in 6.42s, fresh debug PID 9220.
Vite returned HTTP 200 on 5174 and served 3 gracePriority matches. Browser AX
inspection loaded the current app and showed the expected missing-Tauri-IPC
empty state. All browser previews were moved off 5174; native WebKit PID 9575
had an established 5174 connection before touching WorkspaceAccounts.tsx.
The Vite log recorded the corresponding fresh WorkspaceAccounts HMR update.
Latest native dev app left running. CUA cannot bind by
existing debug PID, so native visual checks of ordering, pointer/focus, both
themes at tray width and reduced motion remain Review. Never launched production
for QA. Owner check: in the DEV tray panel choose Subscription expiry; Plus
accounts in their active extra week should precede regular subscriptions.
Reverse keeps the grace group first and reverses deadlines within each group.

Resumed verification, 29 November: the current sorter and regression fixtures
remain intact; no additional implementation change was needed. TypeScript
passed again. The first resumed Vitest process was terminated (143) during a
concurrent project dev restart; complete rerun passed: 553 tests / 49 files,
31.92s, exit 0. Final pnpm run dev:restart passed; fresh debug PID 8871 and
successful native dev build observed. Vite returned HTTP 200 and served all
3 gracePriority matches. Native WebKit PID 8928 connected before the final
touch; fresh WorkspaceAccounts.tsx HMR update confirmed at 14:48 Tehran.
The latest native dev app remains running. Final >=100 MB inventory was empty;
the 3 GB current Rust compiler cache is retained per the updated owner rule.
No additional production build, temporary QA output or obsolete artifact was
created during this verification-only continuation; reclaimed 0 bytes. Browser AX again showed only the expected no-Tauri-IPC empty state.
CUA's macOS API still resolves apps by name/path/bundle ID with possible launch,
not by existing debug PID, so native visual acceptance remains Review under the
project's QA restriction. No installed production app was launched.

# Hide Floating subsettings while disabled

2026-11-28 · Implemented; native visual acceptance Review.

Owner requested that Floating show no subordinate options while its master
switch is off. Wrap its preview and Providers & limits together in the shared
SettingsReveal, preserving the master switch and saved provider/window choices.
Applied emil-design-eng and animate: reuse reversible 200ms state-indication
collapse; inert/aria-hidden take effect immediately, keyboard/reduced motion
remain instant. No new styles, dependencies, Rust, credential or release changes.
DESIGN.md records the revised behavior. Updated the existing disabled-floating
regression to assert hidden preview/options and preservation of choices on enable.

TypeScript passed; all 551 Vitest tests / 49 files passed, production build and
whitespace checks passed. Comparable production JS/CSS gzip increased 40 bytes
versus the just-built 1.1.0 candidate. Dev restart succeeded: native build 0.50s,
fresh debug PID 1328 left running. Vite returned HTTP 200 and served
SettingsReveal open: preferences.enabled. Native WebKit PID 1389 connected
before the final HMR touch. Native visual/focus/pointer checks in both themes
and live browser DOM inspection were not available/performed; source and HMR
are not visual acceptance. No production app was launched for QA.

Owner check: dev tray → Settings → Display → Floating. Switch it off: only
Show floating usage remains. Switch on: preview and providers return with saved
selections. Keyboard and reduced motion should show the state immediately.

# Orbilap 1.1.0 release preparation

2026-11-28 · Done; published with owner-accepted native verification limits.

Owner requested pushing all accumulated changes and publishing a new GitHub
release, then explicitly approved 1.1.0 and its reviewed notes, accepting the
disclosed native visual and installed-copy upgrade verification limits. Proposed minor version 1.1.0 includes the optional floating orb,
configurable global shortcut, update indicators, provider corrections and
Display settings refinements. Manifests synchronized; English notes and security
review are in docs/releases/1.1.0.md and 1.1.0.security.md.

Acceptance: push reviewed source; after owner approval of 1.1.0 and its notes,
tag the exact source, build/sign separate Apple Silicon and Intel packages,
verify both DMGs/updater archives and tamper rejection, publish through the
approved command, and confirm unauthenticated feed/downloads. Native visual
and installed-copy updater checks remain outstanding and are not claimed.

Published https://github.com/amirmahdinezhad/orbilap/releases/tag/v1.1.0
from tag v1.1.0 at e6ea03939e0cce2058455c45c58adf8e2caa2838. Both local
architecture builds, signed updater archives, compressed DMGs, checksums,
matching app binaries and tamper rejection passed. The approved publication
path reverified the downloaded draft and confirmed the unauthenticated public
feed plus both DMG/archive hashes. See the version security report for scope
and remaining owner-accepted native/upgrade/physical Intel limitations.

TypeScript, 551 Vitest tests, 20 script security tests, 8 release tests,
locked offline Cargo check and full Rust rerun passed (317 unit, 8 integration,
10 opt-in ignored). Initial loaded Rust run exceeded an existing 600ms loopback
test budget; unchanged isolated and full reruns passed. Security gate passed
again on synchronized 1.1.0 manifests; other-platform findings retained in report.
Frontend production JS/CSS gzip increased 10,794 bytes (4.6%) versus v1.0.4
with the same toolchain. Temporary comparison checkout removed.

Dev restart built 1.1.0 in 7.88s; fresh debug PID 88879 remains running.
Vite 5174 returned HTTP 200 and served the floating module; native WebKit PID
89008 connected before the 17:16:29 HMR touch. Native visual automation and
live browser DOM inspection unavailable/not performed; use only an existing
debug process for owner QA, never launch installed production by name.

# Display limit label spacing

2026-11-28 · Implemented; native visual acceptance Review.

Owner requested more space between Gemini and its limit options in both
Floating and Menu bar. The shared UsageLimitChoices grid now uses a 1rem
column gap (previously 6px), preserving aligned Gemini / Claude & GPT rows,
control geometry, selection and wrapping. Applied emil-design-eng and animate:
static spacing only; recorded in docs/DESIGN.md.

TypeScript passed. Full Vitest suite passed: 551 tests / 49 files, exit 0
(/tmp/orbilap-spacing-vitest.log). Initial runs were interrupted by concurrent
project dev restarts; the final run used two workers. Dev restart succeeded,
native build finished in 0.17s and fresh debug PID 78961 was observed running.
Vite returned HTTP 200 on 5174 and served the new gap. Native WebKit had an
established connection and CSS HMR updates were recorded at 17:10 Tehran.
Native UI inspection timed out; both-theme tray-width visual checks remain
unverified. Owner check: Settings → Display, compare Gemini label spacing in
Menu bar and Floating. Latest native dev app left running.

# Dev app relaunch after Quit

2026-11-21 · Done

**Acceptance criterion.** Choosing Quit Orbilap in the macOS dev app stops
the debug app and Vite. Both stay stopped until dev is started explicitly.

An isolated `launchctl submit` job exited successfully and still ran a second
time. Registering the dev supervisor with `RunAtLoad` enabled and `KeepAlive`
disabled keeps it independent of the invoking terminal and stops it after Quit.

The native webview invoked the same Quit command as the panel after startup
with both `pnpm run dev:restart` and `pnpm run run`. After 12 seconds, the
debug app and the listener on port 5174 were absent and launchd still reported
a single run. The installed Orbilap process was running throughout. The
TypeScript check and all 494 Vitest tests passed.

To repeat, run `pnpm run dev:restart`, choose Quit Orbilap from the dev panel,
and wait 12 seconds. `pnpm run dev:status` should report that dev has stopped.

# macOS menu-bar crash during usage refresh

2026-11-21 · Done

**Acceptance criterion.** Reset Timeline and Progress Bars render their
fractional fills and reset markers without aborting the native process.

macOS recorded `SIGABRT` for the installed Orbilap 1.0.2 at 22:11 and
22:20 Tehran time. Launching that bundle reproduced a Rust main-thread
panic from inverted floating-point clamp bounds. The installed workspace
uses Reset Timeline. Narrow timeline fills and fractional progress markers
both reached the same rounded-bar rasterizer. The renderer is identical
between the 1.0.2 and 1.0.3 tags.

The rasterizer now computes its clamp bounds relative to each bar's origin.
A synthetic narrow Reset Timeline fill aborted against the 1.0.2 renderer
and drew successfully after the change. The native Progress Bars regression
also failed before the fix and now checks the actual marker pixel.

TypeScript, 494 Vitest tests, offline Cargo check, and 299 locked offline
Rust tests passed. Ten opt-in Rust tests were skipped. Vite returned HTTP
200 on port 5174, Tauri built, and macOS reported the current dev panel
visible at tray width with a WebKit connection to Vite.
The same dev PID was still running 88 seconds after startup, with no new
Orbilap crash report during the observation.

The fix shipped in v1.0.4. Percentages bypasses the rounded bars in earlier
versions and can be selected under Settings → Menu bar.

# Orbilap 1.0.4 release review

2026-11-21 · Done

The proposed patch release includes the menu-bar crash fix and the dev
supervisor Quit fix. TypeScript, Vitest, locked offline Rust and release tests
passed. The security gate passed for both macOS architectures. The English
release notes and security review are in `docs/releases/`.

The owner approved v1.0.4. Commit `7108a7f` and its annotated tag were pushed.
Both single-architecture builds came from that tagged commit. The approved
publication command reran security checks, verified the draft assets and
published the release as latest. It confirmed public downloads and checksums
for both DMGs and both updater archives. Both signatures rejected modified
archives.

The native Settings → Updates test window showed 1.0.4 and reported that
the app was current. The updater downloaded the public release for a
disposable Apple Silicon 1.0.3 copy and installed 1.0.4 only after a separate
install call. Physical Intel execution and relaunch from the installed app
were outside this verification. The 1.0.4 native dev panel is running on
port 5174.

Public release: <https://github.com/amirmahdinezhad/orbilap/releases/tag/v1.0.4>.

# Codex plan-aware menu-bar defaults

2026-11-24 · Review (native visual check outstanding)

**Acceptance criterion.** With no explicit limit selection, a Codex Plus
account shows its reported 5-hour limit and a Pro account shows its reported
weekly limit. Provider logos and the app logo default on. Saved logo opt-outs
and explicit account/workspace limit selections survive unchanged.

The settings checkboxes and native tray now use the plan-specific defaults.
Unknown plans and other providers retain their reported-window defaults;
legacy workspaces with automatic limits disabled retain that preference.
The existing app-logo default, manual opt-out and empty-usage fallback remain.
No control geometry, theme tokens or motion changed. DESIGN.md records the rule.

**Verification.** TypeScript passed; all 496 Vitest tests in 45 files passed
on the final run. An earlier run passed the assertions but reported a React
scheduler callback after jsdom teardown; a complete rerun exited successfully.
The locked offline Rust suite passed 299 tests with 10 opt-in tests ignored.
Native renderer regressions exercise Plus/Pro selection, provider logos and
both app-logo states in all three display styles. Offline Cargo check and the
production frontend build passed. Compared with HEAD using the same build
command/dependencies, production JavaScript increased from 623,584 to 623,683
bytes (+99), or 198,222 to 198,271 gzip bytes (+49). The temporary baseline
checkout was removed.

The latest source is served on port 5174. A connected WebKit client and a fresh
HMR update for WorkspaceMenuBar.tsx were observed. The final clean dev restart
is left running. Direct native UI inspection was unavailable: the computer-use
service could not identify the standalone dev app, and browser preview returned
"native pipe closed before response". Visual checks in both themes, pointer
and keyboard interaction, and reduced-motion inspection remain for review.
No accounts or saved appearance choices were changed for verification.

**Owner check.** Open the dev tray panel → workspace settings → Menu bar.
For an account without a saved override, Plus should select only 5-hour and
Pro only Weekly. Both logo switches should start on. Switch either off and
reopen settings to verify persistence. Existing explicit selections stay as-is.

# Google paid-plan expiry reconciliation

2026-11-24 · Review (native account-panel verification unavailable)

**Acceptance criterion.** After an authenticated Google usage refresh confirms
`currentTier.id = free-tier` with no paid tier, the former Pro account leaves
the paid account list and the existing 30-second cleanup removes its workspace
references. Network/authentication errors, missing metadata, unknown tiers,
legacy tiers and exhausted quota must not revoke a saved connection.

The previous usage verification rejected non-paid accounts but discarded that
subscription observation, leaving the saved Pro metadata active indefinitely.
Identity-checked subscription observations now persist atomically in an
owner-only `subscription.json` inside the managed account home. Lists and the
existing expiry cleanup consume that state. Re-enrollment with a confirmed
paid plan replaces an older free observation. A paid tier takes precedence
over a free current tier; an explicit free-tier ID cannot masquerade as Pro
through its display name. No UI styling, controls, motion or frontend source
changed; no dependency or app-version changes were made.

Schema reference: Google's Gemini CLI `LoadCodeAssistResponse` and `UserTierId`
(<https://github.com/google-gemini/gemini-cli/blob/main/packages/core/src/code_assist/types.ts>),
reviewed 2026-11-24. Unknown/legacy values remain conservative rather than being
interpreted as expired access.

**Verification.** TypeScript passed; all 496 Vitest tests passed. Locked offline
Cargo check and all 300 Rust tests passed (10 opt-in tests ignored). The new
synthetic regression exercises Pro → free, stale index replacement, unknown
and error responses, renewal/re-enrollment, the actual expiry cleanup,
last-login cleanup and repeat cleanup. No live credentials were used as test
fixtures. Existing identity verification finishes before recording observations;
trusted HTTPS endpoints, per-request bearer tokens and error redaction remain.
The native development build succeeded and Vite returned HTTP 200 on port 5174.
The latest dev app is left running. Direct native inspection failed because
Sky Computer Use returned `native pipe closed before response`; live account
state and visual panel behavior remain unverified. No live private account data
was exported or manually edited. This task does not change frontend bundle size.

**Security.** `pnpm run test:security` passed all 19 tests.
`pnpm run security:check` passed policy checks, the JavaScript dependency audit
and redacted working-tree/history secret scans, but failed the macOS Rust audit
on existing dependencies: cookie 0.18.2 (RUSTSEC-2026-0594; fixed in >=0.18.3)
and url 2.5.8 (RUSTSEC-2026-0592; fixed in >=2.5.9). Dependency remediation
and a fresh full security gate are required before release. No release was
prepared or published. Independent Codex Security review was unavailable in
the current toolset.

**Owner check.** Open the development tray panel and refresh accounts with
Google reachable. When Google confirms free access, the former paid account
should disappear within the existing cleanup interval (30 seconds after the
response). A request error should preserve the connection. The installed
release is unchanged.


# Positive remaining quota displayed as zero

2026-11-25 · Review (direct native panel inspection unavailable)

**Acceptance criterion.** Positive remaining quota below 0.5% must display 1%,
and 100% or more used must display 0% remaining. The home card, accessible
meter, Codex usage dialog and native menu-bar labels agree. Existing rounding
above the minimum, used-mode behavior and exhaustion decisions are preserved.

**Implementation.** Nearest-integer rounding previously turned 0.1% remaining
into 0%. A shared frontend formatter and matching Rust formatter preserve a
minimum of 1 for positive remaining quota. Raw provider usage, sorting, warning
thresholds and reset/exhaustion logic remain unchanged. Existing uncommitted
workspace-default and Google subscription changes were preserved.

**Verification.** TypeScript passed; 45 Vitest files / 505 tests passed.
`cargo check --offline --locked` and `cargo test --offline --locked` passed:
293 unit tests plus 8 integration tests, with 10 opt-in tests ignored.
Regression cases cover 99.5, 99.51, 99.9, 99.999, 100 and 101 percent used
across the card/meter and native menu-bar labels; the dialog covers low
remaining values and true zero. `git diff --check` passed.

`pnpm run dev:restart` completed. Vite serves the updated AccountUsagePreview
on port 5174; the native build finished and fresh debug PID 19051 was observed.
A WebKit client had established connections to 5174 before touching the frontend
file; a fresh HMR update for AccountUsagePreview.tsx followed. Latest native dev
app is left running. Direct native inspection failed because Computer Use
could not target the standalone debug executable (bundle identifier resolves
to multiple packaged apps); browser preview failed with "native pipe closed
before response". The exact account value and both-theme native visual checks
could not be independently verified. No live account data was modified for QA.

**Skills.** Applied the installed Emil design-engineering guidance and animate's
motion gate: this is a numeric readout correction, so no new motion is needed.
Existing shared controls and theme/focus/pointer behavior are preserved.

**Owner check.** Open the development tray panel with the affected GPT account.
When the provider reports positive remaining capacity under half a percent,
the card and menu bar should show 1%; exhausted capacity should still show 0%.
Refresh the same account before comparing with GPT. This change is local only.

# Expire confirmed Codex reset notices

2026-11-25 · Review (direct native inspection unavailable)

**Acceptance criterion.** An upcoming reset notice disappears at its deadline.
Confirmed regular resets and banked credits never replace it with a history
banner, including after refresh or reopening the panel. Predictions observed
before a confirmed reset cannot reappear; a newer valid prediction or future
announcement remains eligible.

Removed the 24-hour confirmed-history banner from CodexResetNotice. Existing
notice controls, shared styles and immediate expiry behavior remain in place;
Emil's interaction review required no new motion. DESIGN.md records the rule.

**Verification.** TypeScript passed and all 508 Vitest tests in 45 files passed.
Regression coverage includes regular/banked deadlines, subsequent confirmation,
refresh/remount, stored history, older/newer predictions and future announcements.
Comparable production builds with identical current source/dependencies except
this component reduced JavaScript from 623,777 to 623,531 bytes (-246), and gzip
from 198,309 to 198,246 bytes (-63). Temporary comparison files were removed.
Vite served the changed component on port 5174; a connected WebKit client and
fresh HMR update were observed. Clean restart succeeded, the native dev build
completed and a fresh debug app PID was present. The app is left running.

Direct native visual checks in both themes and live browser snapshot remain
unverified: Computer Use timed out for Orbilap, its bundle ID was ambiguous and
the standalone debug executable was rejected as an app. Browser preview failed
with "native pipe closed before response". No account data was changed for QA.

**Owner check.** Open the development tray panel. The old Reset confirmed card
should be absent. Future reset notices should disappear when their countdown
reaches the deadline and remain absent after refreshing or reopening the panel.

# Antigravity shared quota presentation

2026-11-25 · Review (native visual verification outstanding)

**Acceptance criterion.** Match the owner's 25 November Antigravity quota
reference: Gemini Models shows Weekly Limit Remaining before Five Hour Limit
Remaining, with remaining percentages, circular meters and reset explanations.
Claude and GPT models appears inside Additional limits with the same order.
Use measured account-scoped values; missing readings never become 100% capacity.

**Implementation.** The Rust card parser now retains reported partner groups
instead of dropping third-party buckets. Catalog fallback retains available
Claude/GPT readings under their actual reported model names; it does not infer
shared capacity. The frontend preserves shared Gemini groups as the main view
and puts other reported groups in the existing disclosure. Carbon/Argon no
longer receive featured columns. A reusable provider-quota group owns row,
ring, deadline tooltip and skeleton geometry. No dependencies or account
credentials changed. Existing unrelated local work was preserved.

**Reference and design.** Owner screenshot and the official Plans documentation,
https://antigravity.google/docs/plans (read 25 November), which explicitly
identifies shared Gemini quota and five-hour/weekly limits. The screenshot
establishes the partner grouping and weekly-first presentation. Applied the
installed emil-design-eng and animate skills. Static quota data needs no new
motion; Additional retains its shared pointer animation, immediate keyboard
response and reduced-motion rules.

| Before | After | Why |
| --- | --- | --- |
| Featured Carbon/Argon columns | Reported shared Gemini Models rows | Match the provider's current shared quota presentation |
| Partner readings discarded | Claude and GPT models in Additional | Preserve measured partner capacity and reset information |
| Column skeleton | Matching row/ring skeleton | Keep loading geometry consistent with the final content |

**Verification.** TypeScript, all 508 Vitest tests in 45 files, and the production build passed. One full run passed its assertions but reported a React scheduler callback after jsdom teardown in CliProviders.test.tsx; the final complete rerun exited successfully. The locked offline
Rust suite passed 303 tests (including the isolated environment test and eight
CLI tests), with 10 opt-in tests ignored; locked offline Cargo check passed.
Security behavioral tests passed 19/19. The automated security gate passed JS
dependency audit, redacted working-tree/history secret scans and policy checks,
but failed the supported-target Rust audit on existing dependencies:
`cookie` 0.18.2 / RUSTSEC-2026-0594 (fixed in >=0.18.3) and `url` 2.5.8 /
RUSTSEC-2026-0592 (fixed in >=2.5.9). These remain unresolved and block release
approval; no release or version change was requested. New quota-parser fixtures
use synthetic data; provider requests, trusted endpoints, authentication,
account mutation commands and credential storage were not changed by this task.
Production JavaScript compared with the pre-task working tree increased from
623,531 to 624,635 bytes (+1,104), gzip 198,246 to 198,603 (+357), using the same
build command and dependencies. The standalone QA entry is excluded from normal
production builds.

The final clean dev restart succeeded on port 5174 with fresh native PID 67296.
Vite served the new quota component and explicit synthetic preview. A native
WebKit connection was established before touching the new component; Vite
logged its HMR update at 02:27:37. The Tauri log reports a successful dev build.
Direct visual inspection could not be completed: browser preview returned
"native pipe closed before response"; the native controller could not target
the unbundled dev binary and reported ambiguous installed bundle IDs. Both-theme
visual checks, native pointer/keyboard checks and reduced-motion visual checks
remain outstanding. No live account data was exported or screenshotted.

**Owner check.** Open the running dev tray panel and inspect an Antigravity
account. Gemini Models should show Weekly then Five Hour remaining with reset
countdowns. Expand Additional limits to see Claude and GPT models. Check both
themes, Tab focus on meters (exact reset tooltip), keyboard disclosure and
reduced motion. A read-only synthetic example is also available at
http://localhost:5174/scripts/motion/antigravity-preview.html; append
?theme=light for the light theme. No provider requests or account writes occur
on that fixture page.

# Antigravity home-card style correction

2026-11-25 · Review (native visual verification outstanding)

**Owner clarification.** Follow Antigravity's quota grouping while matching the
visual style of Orbilap's other cards. This supersedes the circular-meter and
bordered-row treatment in the preceding task.

**Acceptance criterion.** Shared Gemini limits use the existing home metric
columns, percentage typography, progress bars and reset tooltips. Weekly stays
before 5-hour. Claude/GPT shared limits stay in Additional with the same style.

**Implementation.** AntigravityQuotaGroup now delegates to AccountUsagePreview;
labels are Gemini · Weekly / 5-hour and Claude & GPT · Weekly / 5-hour. Removed
the bespoke circular-meter renderer, reset paragraphs and all related CSS.
All accounts use the standard loading skeleton. Provider grouping, measured
values and backend parsing remain as implemented in the preceding task.
The read-only synthetic preview now renders those same shared components.
Applied emil-design-eng and animate: reuse existing states and disclosure
motion; no additional animation or control overrides.

| Before | After | Why |
| --- | --- | --- |
| Circular meters and bordered rows | Existing home progress metrics | Match the owner's other account cards |
| Dedicated row skeleton | Standard account skeleton | Preserve shared loading and loaded geometry |

**Verification.** TypeScript and production build passed. JavaScript decreased
from 624,635 to 622,267 bytes (-2,368), gzip from 198,603 to 197,786 (-817),
compared with the immediately preceding working tree using the same build and
dependencies. No Rust, authentication or account-data behavior changed in this
correction. The previous task's dependency security findings remain recorded.
Final full-suite and live-dev evidence is recorded below.

**Owner check.** Open the Antigravity card in the dev tray panel and compare its
labels, percentages and progress bars with Codex/Claude. Expand Additional to
see Claude/GPT limits. Check both themes, meter tooltip focus and keyboard
expansion. Direct native visual verification remains unavailable through the
current UI tooling, as recorded in the preceding task.

Final checks: all 508 Vitest tests in 45 files passed; TypeScript passed. Clean
restart succeeded with native PID 72478, successful Tauri dev build and Vite
serving AccountUsagePreview from the updated Antigravity component on port
5174. WebKit had an established connection before the component was touched;
the resulting HMR update was recorded in /tmp/orbilap-vite-5174.log. The browser
preview retry again failed with "native pipe closed before response", so direct
visual inspection in both themes remains outstanding. The latest native dev
app is left running. git diff --check passed.

# Antigravity limit order

2026-11-25 · Review (native visual verification outstanding)

**Owner decision / acceptance criterion.** Show 5-hour before Weekly in both
the main shared Gemini metrics and the Additional Claude/GPT metrics. This
supersedes weekly-first ordering recorded above. Keep the standard card style.

The shared Antigravity group sorter now ranks 5-hour/5h, Weekly, then any other
reported periods. Existing integration assertions cover both main and Additional
order. No geometry, motion, theme, backend or saved preference changes.
DESIGN.md records the updated decision. Final checks follow below.

Checks: TypeScript, all 508 Vitest tests in 45 files and the production build
passed. Clean dev restart succeeded on 5174 with new native PID 74811 and a
successful Tauri build; the served component contains the five-hour-first
sorter. The latest dev app is left running. Native visual inspection remains
unverified because of the UI tooling failure recorded above.
A native WebKit connection was established before the final touch; Vite logged
the AntigravityQuotaGroup HMR update, confirming delivery to a connected client.

# Local owner-test package of pending changes

2026-11-26 · Review (owner installation and tray-panel testing outstanding)

**Request / acceptance criterion.** Produce a fresh local installable build of
pending changes so the owner can test before separately authorizing publication.
Keep the existing 1.0.4 version; do not push, tag or publish.

**Scope.** Existing workspace/menu-bar defaults, positive remaining-percent
rounding, expired Codex notices, confirmed-free Antigravity expiry cleanup and
shared Antigravity limits (5-hour then Weekly, partner limits under Additional).
Fixed the two previously recorded supported-target dependency audit findings:
cookie 0.18.3, url 2.5.9 and form_urlencoded 1.2.3 in Cargo.lock.

**Checks.** Frozen install; TypeScript; 508 Vitest tests; 19 security script tests;
8 release tests; release configuration check; locked offline Cargo check and
302 Rust tests passed (10 opt-in tests ignored). Fresh security gate passed for
both macOS architectures. Advisory/npm recheck confirmed picomatch 4.0.7 is still
latest and GHSA-fc5q-39xc-vjpf is withdrawn. Details and residual limits are in
`docs/releases/1.0.4.security.md` under the dated local-candidate section.

Clean dev restart succeeded, with Vite on 5174, successful native build and PID
33890. Served AntigravityQuotaGroup includes five-hour ordering. Native WebKit
was connected before a source touch; fresh HMR logged at 14:48:49 host time.
Direct visual/native account checks remain unavailable through current UI tools.
The first concurrent packaging process was stopped by dev restart cleanup;
packaging was rerun after restart. No installed app/account data was replaced.

**Owner test.** Quit the installed Orbilap before launching the fresh copy to
avoid single-instance forwarding. Install/open the Apple Silicon test DMG.
Check Antigravity Gemini and Additional limits show 5-hour before Weekly; compare
card and menu-bar percentages near exhaustion; confirm expired reset banners
stay absent after refresh/reopen. Check workspace menu-bar settings and both
themes. Review real account expiry only with disposable accounts. Report the
result before choosing a public version and authorizing publication.

**Artifact verification.** Fresh Apple Silicon DMG saved to
`release-artifacts/local-test-20261126-145007/Orbilap_1.0.4_test_20261126-145007_aarch64.dmg`
(8,192,190 bytes). `hdiutil verify` passed; the read-only mounted app passed
strict deep code-signature verification, contains only arm64, matches the built
binary byte-for-byte and includes both Assets.car and icon.icns. The temporary
verification mount was ejected. SHA256:
`88c8594084a9f282ae42a89fe9ec94a9da52ef97576e384e50e79f01f8900aae`.
The output folder includes local English test notes, build-input SHA256 manifest
and checksum. Final security gate, release configuration check and diff check
passed after recording the local candidate. No GitHub operations were performed.

# Omit expired Google accounts on first open

2026-11-26 · Review (real expired-account native verification outstanding)

**Owner report / acceptance criterion.** The local test package briefly showed
the expired Google card, then an expiry error without limits; manual Refresh
removed it. On first load, verify before revealing the card and omit a
confirmed-expired account automatically, without that intermediate error.

AntigravityAccounts now keeps the existing loading skeleton while visible
workspace accounts run their first parallel usage/plan checks. If a check
fails, it re-reads the native account list, whose persisted verified billing
state already excludes confirmed-expired accounts. Only that native list
controls removal: network/authentication errors and a failed list recheck
preserve the original account. Successful and failed readings are reused when
rendering retained cards, with no second quota request. Workspace/refresh
changes discard pending verification results. Background workspace-reference
cleanup keeps its existing native behavior. No Rust, credential storage,
provider endpoint, account deletion policy or app-version changes in this fix.

Applied the installed Emil design engineering guidance and animate decision
gate: reuse existing skeleton/list states and add no animation, theme overrides
or controls. DESIGN.md records the initial-loading behavior. Tests cover a
pending first check, expired card/error omission without refresh, transient
failure retention and single-request reuse, and a workspace change during
verification.

**Verification so far.** TypeScript and the 13 Antigravity component tests
passed. Locked offline Rust suite passed 302 tests (10 opt-in ignored).
19 security script tests and the fresh Apple Silicon/Intel security gate passed;
non-macOS findings remain as printed by the gate. No secrets or account exports
were used in fixtures. The production build passed. Compared with the exact
pre-fix frontend in a temporary isolated copy using the same dependencies and
build command, JavaScript changed from 622,305 to 622,686 bytes (+381), gzip
197,802 to 197,946 (+144). The temporary copy was removed.

Clean dev restart succeeded on port 5174, native build completed and fresh
PID 40367 was observed. Served AntigravityAccounts.tsx contains the initial
Promise.allSettled verification. A native WebKit connection to 5174 was
established before touching the component for HMR. Browser preview could not
connect (`native pipe closed before response`). Sky can inspect an installed
`tauri://localhost` panel, but cannot independently select the standalone dev
process; that installed view does not verify this source change. No installed
app, DMG, version, tag or public release was replaced by this fix.

**Owner check.** In a build containing this change, open a workspace with a
Google account whose plan has ended. It should show loading, then omit that
account without an expiry toast or Refresh. With a transient Google connection
failure, the account should remain and show its existing retryable error.

**Final checks.** All 511 Vitest tests in 45 files passed. The first full-suite
process was stopped by the mandated dev restart; the complete rerun exited 0.
Vite logged the connected-client AntigravityAccounts HMR update at 15:00:00
host log time. git diff --check passed. The latest native dev app remains
running. First-open expiry behavior is covered by synthetic component/native
billing tests; end-to-end verification with a disposable expired Google account
in the native panel remains for review.

# Additional limits disclosure spacing

2026-11-26 · Review (native visual verification outstanding)

**Acceptance criterion.** The Additional limits title is closer to its expanded
child metrics than to the preceding metrics, or at least equally spaced. Match
the owner's screenshot while retaining the shared account-card style.

**Change.** Applied emil-design-eng to the shared disclosure spacing. The normal
home account preview's 12px top margin was also applying inside the expanded
body, adding to the child's 8px inset. Remove that margin within Additional
limits for all home cards. Keep the child inset and existing geometry, theme
tokens, keyboard focus, pointer behavior, reduced-motion and disclosure timing.
No new animation or dependency was added.

| Before | After | Why |
| --- | --- | --- |
| Child preview adds a 12px top margin above its existing inset | No preview top margin inside Additional | Visually associate the title with its children instead of the previous section |

**Verification.** TypeScript and production build passed. Comparable production
CSS changed from 222,829 to 222,916 bytes (+87), gzip 38,015 to 38,023 (+8).
JavaScript stayed 622,686 bytes (gzip differs by 2 bytes between build outputs).
No Rust or account-data changes. Final test and live-dev results follow below.

**Owner check.** Open the dev tray panel, expand an account's Additional limits,
and compare the gap above and below its title in both themes. The child metrics
should sit 12px closer to the title. Verify keyboard expansion and that the
existing focus outline is unobscured. Native visual verification remains for
review if the UI controller is unavailable.

Final checks: all 511 Vitest tests in 45 files passed, alongside TypeScript and
production build. Clean dev restart succeeded on 5174 with fresh native PID
44331 and a successful Tauri dev build. Served CSS contains the corrected
margin rule. Native WebKit connections were established before touching
home.css for HMR. Browser preview again returned "native pipe closed before
response", leaving direct both-theme/native visual checks outstanding. The
latest native dev app remains running.

# Remove Additional limits count

2026-11-26 · Review (native visual verification outstanding)

**Acceptance criterion.** No account card shows a count badge next to Additional
limits. The disclosure still opens the same reported limits.

Removed the count from the shared AdditionalLimits trigger, so all callers use
only the existing chevron and label. Updated the existing disclosure tests to
expect the accessible name without a numeric suffix. DESIGN.md records the
rule. Applied emil-design-eng: remove redundant visual weight while preserving
spacing, focus, keyboard, pointer and reduced-motion behavior. No new motion.

| Before | After | Why |
| --- | --- | --- |
| Additional limits plus numeric badge | Chevron and Additional limits label | Owner requested removal across account cards |

Owner check: open any account card with extra limits; confirm no count appears
and expand the disclosure. Final automated and live-dev results follow below.

TypeScript, all 511 Vitest tests in 45 files, and production build passed.
JavaScript decreased from 622,686 to 622,603 bytes (-83), gzip from 197,948 to
197,929 (-19), compared with the preceding build using the same dependencies.
Clean dev restart succeeded on 5174 with native PID 46210 and a successful
Tauri build. Served AccountUsagePreview source no longer contains provider-count.
Direct native visual inspection remains unavailable through the UI controller
as recorded in the preceding task; the latest native dev app is left running.
With native WebKit connected, touching AccountUsagePreview produced a fresh
Vite HMR update. No accounts, saved preferences or provider data were changed.

# Banked reset balance on account cards

2026-11-26 · Review (native/light-theme visual checks outstanding)

**Acceptance criterion.** Connected Codex account cards with a positive reported
reset balance show the existing Layers icon and count beside the subscription
deadline, or beside the fallback email. Zero, unknown and disconnected balances
are omitted. The balance has a tooltip and an accessible description, keeps the
existing account actions, and adds no provider request or animation.

**Change.** The owner approved the emil-design-eng proposal for muted inline
metadata. Added a reusable secondary metadata slot to AccountIdentity and passed
the existing quota balance from WorkspaceAccounts. The icon and count remain
together in the metadata row; a quiet dot separates them from existing text.
DESIGN.md records the pattern. Existing quota-loading and reconnect tests now
check account-scoped counts, live updates, zero/unknown balances and disconnected
accounts. No Rust, credentials, provider endpoints or saved account data changed.

| Before | After | Why |
| --- | --- | --- |
| Reset credits require opening account options | Muted Layers icon and count beside the deadline/email | Show the useful balance without another card row or action |
| Secondary identity content is fixed | Optional shared metadata slot | Reuse the existing identity layout and theme tokens |

**Verification.** TypeScript and all 511 Vitest tests in 45 files passed on the
initial completed implementation. Production build passed. Before concurrent
account-switch copy edits, the comparable build increased JavaScript by 338 bytes
(84 gzip) and CSS by 353 bytes (72 gzip); no dependency was added. The separate
read-only fixture passed an explicit TypeScript check including its source.
The actual WorkspaceAccounts component rendered in Dia at a 430px container in
dark mode, with synthetic balances of 3, 1 and 0. Screenshot and accessibility
tree confirmed inline positive balances, the email fallback and no zero marker.
Local screenshot: `/tmp/orbilap-reset-balance-preview-dark.png`.

The required dev restart succeeded on 5174. Latest observed native PID 49604
has a successful Tauri dev build. Served WorkspaceAccounts source includes the
balance. With preview tabs no longer connected and a native WebKit client
established, touching WorkspaceAccounts produced fresh HMR and the expected
Fast Refresh fallback through App. The native app remains running.
The browser connector failed with `native pipe closed before response`; Sky
cannot target the standalone dev binary. Native visual, light-theme and direct
tooltip/focus/reduced-motion checks remain for review. The new balance has no
motion and reuses the existing tooltip behavior.

**Owner check.** Open the DEV tray panel and inspect a connected Codex account
with reset credits. Its secondary row should show Layers and the correct count;
hover for the available-reset description. Check light and dark themes and that
More/Switch keyboard focus is unchanged. For synthetic examples only, open
`http://localhost:5174/scripts/motion/reset-balance-preview.html`; add
`?theme=light&width=380` for the narrow light preview. The sample never calls a
provider or changes account data. Final checks on the concurrent working tree
are recorded below.

Final source checks passed: TypeScript, all 511 Vitest tests in 45 files,
production build and git diff --check. The final combined working-tree build is
622,885 bytes of JavaScript (197,996 gzip) and 223,269 bytes of CSS (38,095 gzip).
The final dev restart and live status are recorded below.

Final dev restart succeeded with native PID 51470 and a successful Tauri build.
Vite returned HTTP 200 on port 5174, with native WebKit connections established
before the final WorkspaceAccounts HMR touch. The dev app is left running.

# Remove Codex switch instruction

2026-11-26 · Review (native visual inspection unavailable)

**Acceptance criterion.** Omit “Choose an account’s switch button to activate
it in Codex.” while preserving account switch buttons and installation and
reconnection guidance. Applied emil-design-eng to the existing home surface;
no new controls, styles or motion. DESIGN.md records the copy decision.

**Verification.** TypeScript passed and all 511 Vitest tests in 45 files passed.
The existing switching tests still exercise activation and busy locking.
Clean dev restart succeeded, native build finished and fresh app PID 49604
was observed. Port 5174 serves the updated component without the removed text.
An established WebKit connection and a fresh WorkspaceAccounts HMR update were
observed. The native dev app remains running. Live browser/native visual
inspection (including both themes) was unavailable because the UI service
returned “native pipe closed before response”. No version bump or publication.

# Neat Refresh for banked resets

2026-11-28 · Review (direct native visual check unavailable)

**Acceptance criterion.** Use the Neat Refresh glyph for every Banked reset
symbol through the shared BankedResetsIcon, preserving sizes, theme colors,
accessible names, confirmation and existing pointer/keyboard behavior.

Compared the owner's refresh.svg with the installed @neaticons/react 1.6.0
rounded-stroke and sharp-stroke Refresh components. Refresh exists, but neither
matches the supplied dashed arc exactly. Reused the installed rounded-stroke
Refresh and reported this difference to the owner. All four BankedResetsIcon
callers (card balance, sorting, reset section and announcement) now inherit it.
Removed the unused Layers import. DESIGN.md records the replacement. Applied
emil-design-eng; this static glyph replacement requires no new motion.

| Before | After | Why |
| --- | --- | --- |
| Layers for banked credits | Shared Neat Refresh | Follow the owner's refresh-symbol direction consistently |

**Verification.** TypeScript and all 511 Vitest tests in 45 files passed.
Production build and git diff --check passed. Comparable production JavaScript
changed from 622,885 to 622,062 bytes (-823), gzip 197,996 to 197,799 (-197).
CSS remains 223,269 bytes (38,095 gzip). No dependency, Rust, account-data or
credential changes. Existing busy/check/retry icons retain their state meaning.
CUA inventory returned no surfaces with `native pipe closed before response`;
Sky returned `Invalid app: com.7skylab.orbilap.dev`. Direct native both-theme
visual and pointer/focus checks remain for review. Live restart evidence follows.

**Owner check.** Open the DEV tray panel. Check a positive banked-reset balance,
Sort → Banked resets, the reset Use action, and a banked-credit announcement
when one is available. All use the same rounded-stroke Refresh. Check both
appearances; no credit needs to be consumed to inspect the glyph.

Live verification: dev restart completed a fresh native build in 50.83 seconds;
new PID 63751 is running. Vite returned HTTP 200 on 5174 and the served icons
module contains `BankedResetsIcon = neat(Refresh)`. Only native WebKit clients
were established before touching icons.tsx for HMR. The latest native dev app
is left running. Direct browser/native visual inspection remains unavailable.

# Restore disconnected account warning outline

2026-11-28 · Review (native visual verification unavailable)

**Acceptance criterion.** Codex cards requiring reconnection show a complete
1px warning outline in both themes, and connected cards retain their existing
appearance. The final shared card stylesheet now adds a warning-token inset
outline to is-disconnected, matching active-card geometry without layout shifts.
Applied emil-design-eng; no motion or control changes. DESIGN.md records the rule.

| Before | After | Why |
| --- | --- | --- |
| Neutral card edge when disconnected | Theme warning outline | Make reconnection state visible on the full card |

**Verification.** TypeScript passed; all 511 tests in 45 files passed. Diff
whitespace check passed. dev:restart was invoked; its calling process exited 143,
but the independent launchd supervisor restarted Vite and successfully compiled
and launched the native app (PID 69628; build completed in 3.50s). Port 5174
serves the new outline rule. An established native WebKit connection and fresh
orbilap.css HMR were observed; browser clients were also present, so native-only
HMR isolation was not completed. Native app remains running. CUA inventory
failed with native pipe closed before response, and Sky could not resolve the
dev app. Both-theme native visual, keyboard/pointer and live-page inspection
remain unverified. No Rust, account data, credentials or version changes.

**Owner check.** Open the DEV tray panel and inspect a Reconnect needed card
in dark and light themes; the yellow warning edge should surround the card.


## Disconnected card warning edge — 2026-11-28

Status: review (native visual verification unavailable). Restore the warning
edge on home Codex cards with is-disconnected, using the shared home-warning
theme token and the existing inset shadow geometry. Retain the neutral surface
and Reconnect needed text/icon. No new motion, dependencies or credential changes.
Applied emil-design-eng; no interaction needs animate.

| Before | After | Why |
| --- | --- | --- |
| Disconnected cards retain neutral edges | Shared warning inset edge | Make reconnection state visible in both themes without shifting layout |

TypeScript and 511 tests across 45 files passed. Restart built native dev in
3.50 seconds, PID 69628. Served CSS contains the disconnected selector.
WebKit connections and a fresh CSS HMR update at 08:52:03 were observed;
browser clients were also present, so native-only HMR was not isolated.
CUA returned no surfaces (native pipe closed); Sky reported Invalid app.
Live browser snapshot and native both-theme focus/pointer/reduced-motion checks
remain unverified. Acceptance: open a disconnected card in the DEV tray panel
in both themes, confirm warning edge and Reconnect needed remain visible,
and verify connected/active cards retain their existing edges.

Final verification after removing a redundant duplicate selector: TypeScript
and all 511 tests passed again. Final dev restart built successfully in 0.67s,
with fresh native PID 71256; served CSS includes the warning rule.
The latest native dev app is left running on port 5174. git diff --check passed.

## Follow-up visual verification — 28 November 2026

Continued at the owner's request. CUA still reports no enabled surfaces
(`native pipe closed before response`), and Sky cannot select the dev bundle
(`Invalid app: com.7skylab.orbilap.dev`). Used Sky's supported Dia control to
inspect the existing read-only reset-balance fixture, with the real
WorkspaceAccounts component and synthetic accounts. Both dark and light themes
at a 380px container show the new Refresh glyph beside positive balances,
without wrapping the icon/count or adding a card row. Zero credits remain
unmarked. Accessible image names report 3 and 1 banked resets available.
Tab from the active card reaches its circular More button with visible focus
and the More options tooltip; the balance introduces no extra Tab stop.
Screenshots are local evidence only:
`/tmp/orbilap-refresh-dark-380.png`, `/tmp/orbilap-refresh-light-380.png`,
`/tmp/orbilap-refresh-light-keyboard.png`. Closed the temporary preview tab.
No product source or preferences changed in this follow-up. Native visual
inspection, reset-count hover tooltip, reduced-motion interaction and the
other three native icon surfaces remain unverified; keep the task in Review.

Follow-up checks: TypeScript and all 511 Vitest tests in 45 files passed again.
The requested dev restart was interrupted (exit 143) while the shared dev
runtime restarted; the resulting supervisor is healthy, Vite returns HTTP 200,
a fresh native build finished in 0.66 seconds, and native PID 72880 is running.
Native WebKit connections were established before the final icons.tsx HMR touch.
No product source was edited by this verification follow-up.

# Dev-only reconnection card preview

2026-11-28 · Review (native visual check unavailable)

**Acceptance criterion.** Show a synthetic disconnected Codex card in the dev
tray so the owner can inspect the warning border. Enabled the ignored local
.env.development.local flag VITE_ORBILAP_PREVIEW_RECONNECT=1. DEV and the flag
must both be true; production excludes the fixture. The real card renderer
shows Reconnect preview (DEV), with no management menu and disabled Reconnect.
It does not enter native account storage or quota fetching. Applied
emil-design-eng; reused static controls and warning styling, no new motion.

**Verification.** TypeScript and git diff --check passed. Clean dev:restart
exited 0; native build finished in 0.66s and fresh PID 72880 was observed.
Vite returned the updated component on port 5174; native WebKit had an
established connection before the WorkspaceAccounts HMR touch, and a fresh
HMR entry was logged. Other browser clients were present, so native-only
HMR isolation remains unverified. Sky cannot resolve the dev app, and the
prior CUA inventory failed; direct both-theme visual inspection remains for
the owner. Dev stays running. No saved account or credential changes.

**Owner check.** Open the DEV tray panel and find Reconnect preview (DEV).
Check the warning outline in both themes. Disable the preview by removing the
local flag or setting it to 0 and restarting dev.

Full Vitest verification: all 511 tests in 45 files passed (21.15s).

# Remove accepted dev reconnection preview

2026-11-28 · Owner accepted the card appearance ("اوکیه") and requested
removing the synthetic preview. Removed the fixture, rendering exceptions,
local-only environment flag and current DESIGN preview instructions. Historical
verification evidence above is retained. The real disconnected-card warning
outline remains. Reused the existing home design per emil-design-eng; no new
interaction or motion. Owner's visual approval resolves the preview appearance
review; independent keyboard/both-theme inspection was not available.

TypeScript and git diff --check passed. Served WorkspaceAccounts source on
5174 contains neither RECONNECT_PREVIEW nor the synthetic card name.


## Pro banked reset incorrectly unavailable — 2026-11-28

Owner reported a Pro account with four credits and a disabled Use button, while
redemption in Codex worked. Supplied screenshot shows the generic unsupported-plan
message (screenshot balance is one); no provider response was supplied.

Found and corrected a reproducible false-negative path: Pro coverage was derived
from displayed usage windows and became empty when Weekly was omitted. Known
Pro variants now use their existing Weekly reset coverage independently of the
usage snapshot. Retain explicit provider unsupported flags, credit expiry,
identity binding, confirmation, fresh revalidation and durable retry IDs.
The screenshot cannot distinguish a missing bucket from provider support=false
or an unrecognized plan string; do not claim the historic response was reproduced.

Added synthetic regression cases for all four recognized Pro variants, four-credit
balance, zero applicable count, missing Weekly/all windows, and explicit provider
rejection. No real credit redeemed, credentials read or provider requests issued.
Reviewed docs/SECURITY.md account identity, explicit mutation confirmation, request
scoping and retry attack surfaces. No change to endpoints or credential handling.
Status: review pending native check with a disposable Pro account.

Dev restart exited 0; after another project check released the Cargo artifact
lock, the native build completed in 46.06s and new PID 74941 launched. Native
WebKit was established before touching WorkspaceAccounts for HMR. Initial
Vitest run had 510 passes and one quick-switch timing failure (Account switch
label absent); a complete rerun was started. Direct live page/native visual
inspection remains unavailable through the previously failing UI services.

Verification: TypeScript passed; 511 Vitest tests in 45 files passed. Locked
offline cargo check passed; Rust suite: 295 unit tests and 8 integration tests
passed, 10 live/opt-in tests ignored. test:security passed 19 tests;
security:check passed Apple Silicon and Intel dependency audits, policy and
redacted secret scans. It reported existing other-target zip advisories,
unmaintained chrono/proc-macro-error/zbus_names/zvariant/zvariant_derive, glib
unsoundness and yanked async-executor; these are outside macOS build trees.
No actual credit was consumed to verify this fix. Native UI automation remained
unavailable in this chat, so real account verification remains for review.
Owner check: reopen Account settings for a Pro account with an available credit;
Use should be enabled even when Weekly usage is absent. Inspect without Confirm
to avoid spending a credit. Explicit provider rejection/expiry must still block.

# Align the banked-reset icon and count

2026-11-28 · Review (native visual check unavailable)

**Acceptance criterion.** The Refresh glyph and count share a visual center,
with the number on the same baseline as adjacent metadata in both themes.

Applied emil-design-eng to the card's existing inline balance. Its number now
uses the metadata baseline instead of centering the full balance within the
row. The SVG is block-level and raised by 0.0625rem to align the painted icon
with the digits rather than the font's line box. The adjustment is scoped to
the card metadata and adds no animation or interaction changes. DESIGN.md
records it.

| Before | After | Why |
| --- | --- | --- |
| Balance centered as a whole within text metadata | Balance shares the metadata baseline | Keep the count aligned with adjacent text |
| SVG centered on full line height | Static 0.0625rem upward optical correction | Center the visible glyph on the numeral |

**Verification.** TypeScript, all 511 Vitest tests in 45 files, production
build and git diff --check passed. CSS increased from 223,390 to 223,470 bytes
(+80), gzip 38,103 to 38,123 (+20). Concurrent unrelated source edits decreased
JavaScript by 31 bytes; this change edits CSS only. Inspected the actual card
fixture at a 380px container in light and dark themes through Dia/Sky. Synthetic
balances of 3 and 1 show the correction; zero remains hidden. Screenshots:
`/tmp/orbilap-reset-align-light.png` and `/tmp/orbilap-reset-align-dark.png`.
Closed the temporary tab before native HMR verification. No account data or
Rust changed. Direct native inspection remains unavailable through the UI
controller, as recorded above; restart/live results follow.

**Owner check.** Open the DEV tray panel and compare the reset icon and count
beside the subscription deadline or email. Check both appearances.

Final live restart: Vite returned HTTP 200 on port 5174; a fresh native dev
process (PID 77873) is running. Latest source is left running. No src frontend
files changed for this fix; native visual redemption check remains unverified.

Live checks passed: dev restart completed the native build in 4.29 seconds,
fresh native PID 77873 is running, and Vite returned HTTP 200 on 5174. Served
home.css includes the alignment rule. Native WebKit connections were established
without preview clients before touching home.css; Vite logged a fresh CSS HMR
update. The latest native dev app remains running.

Complete Vitest rerun passed: 511 tests in 45 files (22.94s). A concurrent
restart then completed; latest native PID 77873 is running, and native WebKit
was established before a final WorkspaceAccounts HMR touch. The synthetic
card is absent from the served source; the dev app remains running.

# Use the owner's exact dashed reset SVG

2026-11-28 · Review (native visual inspection unavailable)

**Acceptance criterion.** Every Banked reset symbol uses the owner's supplied
refresh.svg, including its dashed arc, rather than an approximate library glyph.

Replaced the shared BankedResetsIcon with the original two SVG paths, 24px
viewBox, rounded caps and joins, 1.5 stroke width and 3 3 dash pattern. Inline
stroke widths preserve the supplied weight against global icon styling. The
only visual adaptation is currentColor in place of the fixed near-white color,
so the supplied glyph remains visible in both themes. All four existing callers
inherit it: account balances, sorting, reset Use action and announcements.
The earlier alignment correction remains; no motion or control behavior changed.
This explicit owner choice supersedes the Neat Refresh substitution.
DESIGN.md records the exact asset selection. Applied emil-design-eng.

| Before | After | Why |
| --- | --- | --- |
| Approximate Neat Refresh | Owner-supplied dashed SVG | Follow the exact asset requested |

**Verification.** Both path strings and the dash pattern were compared directly
with the original file and match. TypeScript, all 511 Vitest tests in 45 files,
production build and git diff --check passed. Compared with the immediately
preceding build, JavaScript increased from 622,062 to 622,639 bytes (+577), gzip
197,793 to 197,943 (+150); CSS is unchanged. The light 380px read-only card
preview renders the actual supplied glyph with synthetic balances of 3 and 1.
Screenshot: `/tmp/orbilap-exact-reset-light.png`. Native visual verification is
still unavailable through the UI controller as recorded above. No Rust, provider
requests, credentials or account-data code changed in this task.

**Owner check.** Open the DEV tray panel and inspect the Banked reset balance,
sort option and reset Use action. They should show the supplied counterclockwise
arrow with a dashed lower-left arc. Ordinary refresh actions keep their existing
glyph. Final dark-theme/live evidence follows.

The dark 380px preview also shows the supplied dashed glyph; local screenshot:
`/tmp/orbilap-exact-reset-dark.png`. Closed the temporary preview tab. Final dev
restart succeeded with a 0.61s native build and fresh PID 79876. Vite returns
HTTP 200 on 5174 and serves the original 3 3 dash pattern. Only native WebKit
clients were established before touching icons.tsx; the fresh HMR update was
logged. The latest native dev app is left running. Native visual inspection
remains unverified; both-theme browser card inspection passed.

# Center the supplied dashed reset icon on the number

2026-11-28 · Review (native visual verification unavailable)

**Acceptance criterion.** The number no longer appears below the supplied
reset icon; both share a visual center while adjacent metadata keeps its baseline.

The previous 0.0625rem upward SVG translation remained after replacing the Neat
glyph with the owner's taller, full-circle dashed SVG. Removed that obsolete
translation and retained the existing inline-flex centering, block SVG and
metadata baseline. Applied emil-design-eng and updated DESIGN.md; this static
correction adds no motion, controls or changes to the supplied SVG paths.

| Before | After | Why |
| --- | --- | --- |
| Dashed glyph raised 0.0625rem above its flex center | Native SVG position, centered beside the number | Remove the old library-specific offset causing the number to look low |

**Verification.** TypeScript, all 511 Vitest tests in 45 files, production build
and git diff --check passed. Comparable production CSS decreased from 223,470
to 223,438 bytes (-32), gzip 38,123 to 38,115 (-8); JavaScript bytes are unchanged.
Viewed the actual synthetic card fixture at a 380px container in light mode at
100% and 150% browser zoom, and dark mode at 100%. The enlarged preview showed
the obsolete vertical shift before removal and the centered result afterwards.
Screenshots: `/tmp/orbilap-dashed-align-light-150.png` and
`/tmp/orbilap-dashed-align-dark.png`. Browser zoom restored to 100% and the
preview tab closed. No product settings, account data or Rust were changed.
Direct native visual verification remains unavailable as recorded above.

**Owner check.** Open the DEV tray panel and compare the reset count with the
center of the dashed-circle glyph. Check the deadline and fallback-email rows
in both themes. Final native build/HMR evidence follows.

Live verification: clean dev restart built successfully in 0.71 seconds and
fresh native PID 81930 remains running. Vite returned HTTP 200 on 5174 and
serves the block SVG rule without the old translation. Native WebKit clients
were established with no preview tab connection before the final home.css
touch; a fresh HMR update was logged. The latest native dev app is left running.
# OrbitHUD feature comparison

2026-11-28 · Done (source comparison; no implementation adopted)

**Acceptance criterion.** Compare OrbitHUD's implemented capabilities with the
current Orbilap working tree, identify real gaps and distinguish roadmap or
unverified distribution claims. Preserve existing local work and account data.

**Result.** [Full comparison](docs/ORBITHUD-COMPARISON.md) records the reviewed
OrbitHUD commit `22509ae52a461caf5b1bd2d3618a76ddceee2b13` and public v1.2.7
assets. Main differences are persistent/compact/desktop quota surfaces,
external-auth filesystem watchers, opt-in quota notifications, local Antigravity
token counting, provider/group filtering and Windows/Linux installers. Usage
notifications were deliberately removed from Orbilap; this review does not
reverse that decision. Package-manager publication was not confirmed. Planned
analytics, additional providers, hotkeys and WidgetKit are not counted as shipped.
Recommendations are proposals only; no feature or platform scope was changed.

**Verification.** OrbitHUD compiled with Swift; 19 XCTest tests passed. Its
cross-platform quota/provider, bounds, updater helper, alert and release-stats
suites passed. Anonymous GitHub/AUR checks established the public-artifact and
package-manager limitations documented in the report. No real provider account
was used and no OrbitHUD UI/update/install flow was exercised.

Orbilap TypeScript passed and all 511 Vitest tests in 45 files passed. The first
Vitest invocation was interrupted by an early dev restart; the full rerun exited
0. The clean restart succeeded, Vite returned HTTP 200 on port 5174, native dev
compilation finished and fresh debug PID 86461 was observed. The dev app remains
running. This documentation-only review changed no frontend/Rust code; no
served-source change, HMR change or native UI behavior was claimed as verified.
The temporary external checkout and Swift build output were removed after
recording the pinned sources and results. Existing uncommitted work was retained.

**Owner review.** Read the comparison's implemented-differences table and
suggested discussion. No additional implementation or release approval is needed
to consider this research task complete.


# Unread update dots and explicit download/install

2026-11-28 · Done (owner-approved local test)

**Acceptance criterion.** An unseen newer version marks the home Settings
button and Updates tab with a quiet dot. Opening General or closing Settings
keeps it; rendering the offered release in Updates acknowledges that version
and clears both markers. The offer stays available, with separate Download and
Install & relaunch actions. Seen versions survive relaunch; newer versions get
a fresh dot. Skip suppresses only that release during background checks.

**Change.** Applied emil-design-eng and animate's frequency/purpose gate:
shared UpdateDot is static, pointer-inert and decorative; its parent control's
accessible name/tooltip announces Update available. Reused the circular home
Settings button, Radix tabs, update card, notes dialog, action-row and existing
motion/reduced-motion behavior. Dots sit outside label/glyph layout. A painted
Updates tab acknowledges the offered version using a cancellable animation
frame; opening Settings retains the current tab. Persisted acknowledgements in
orbilap.seenUpdateVersions with a validated, failure-tolerant storage reader.

Discovery now defaults on for missing preferences and preserves saved false
choices. It runs on app launch and once per day while running, with a 15-second
check timeout. Background failures remain silent and retain an existing offer.
Removed automatic downloads. Only explicit Download and Install & relaunch
invoke those operations. Superseded native updater resources are closed;
results arriving after unmount are discarded/closed. Tauri's trusted HTTPS
feed, signed archive verification and capabilities are unchanged. No Rust,
account-data or credential handling was changed by this task. DESIGN.md,
RELEASING.md and USAGE_PREFERENCES.md document the approved check-only flow.

| Before | After | Why |
| --- | --- | --- |
| Temporary update toast, no persistent discovery signal | Version-scoped dots on Settings and Updates | Let users follow the notice without interrupting account work |
| Automatic check downloads immediately | Silent discovery, explicit Download, explicit Install & relaunch | Keep each consequential action under user control |
| Opening Settings resets the selected tab | Retain the current tab and clear only after Updates renders | Acknowledge viewing the release, not opening preferences |

**Verification.** TypeScript, the standalone preview TypeScript check, all 517
Vitest tests across 45 files, production build and git diff --check passed.
Regression coverage includes home-to-Updates navigation, General/close retention,
painted-tab acknowledgement, persistence across remounts, a later release,
explicit opt-outs, quiet offline failure, daily checks while closed, skipped
releases, manual download/install separation and accessible header/tab labels.
Comparable production JavaScript increased from 622,639 to 624,040 bytes (+1,401),
gzip 197,941 to 198,382 (+441). CSS increased from 223,438 to 223,917 (+479),
gzip 38,115 to 38,208 (+93). No dependency was added. Confirmed the synthetic
update text is excluded from production JavaScript.

**Security scope.** All 19 security script tests passed. security:check passed
against the current source for both Apple Silicon and Intel macOS, with no JS
advisories or Gitleaks findings. The locked offline Rust run passed 304 tests;
10 opt-in tests were ignored. The gate also printed findings outside macOS
build trees (zip, chrono, proc-macro-error, zbus_names, zvariant/derive, glib,
yanked async-executor); these are not cleared for other platforms by this work.
Logs: /tmp/orbilap-update-security-tests.log, /tmp/orbilap-update-security.log,
/tmp/orbilap-update-rust.log and /tmp/orbilap-update-full.log. Actual signed
archive download/installation and physical Intel execution were not performed;
this is a local feature test, not release approval.

**Visual/interaction evidence.** Sky controlled Safari/WebKit using the real
HomeHeader and SettingsModal in a same-origin iframe, giving the previews actual
430×600 dark and 380×600 light viewports with synthetic workspace data. Verified
both header/tab dots, retention after General/Close, acknowledgement on Updates,
ready release information and Download, notes/Escape/return focus, simulated
progress, Install & relaunch only after download, and the safe preview-complete
state. Light-theme End-key tab navigation reaches Updates and clears the marker.
Local screenshots: /tmp/orbilap-update-dot-home-dark.png,
/tmp/orbilap-update-dot-tab-dark.png, /tmp/orbilap-update-offer-dark.png,
/tmp/orbilap-update-ready-dark.png, /tmp/orbilap-update-home-light.png,
/tmp/orbilap-update-tab-light.png, /tmp/orbilap-update-offer-light-keyboard.png.
Preview tabs were closed before native HMR verification. Direct standalone
native selection still fails with Invalid app: com.7skylab.orbilap.dev; browser
visual evidence does not claim direct native inspection. OS reduced-motion
interaction remains an owner check; the new marker has no animation.

**Owner check.** The final dev app runs with VITE_ORBILAP_PREVIEW_UPDATE=1.
Click the DEV tray icon, then the dotted Settings button. General should open
with a dotted Updates tab. Close/reopen to confirm the dot remains; enter
Updates to reveal Preview 9.9.9 and clear both dots. Inspect What's new, then
choose Download and afterwards Install & relaunch. These preview operations
only simulate their progress and never install or relaunch the app; updater
acknowledgements/skips/check timestamps are not written in preview mode.
Restart with the same flag to repeat from an unread offer. Run ordinary
pnpm run dev:restart to return to real check behavior. For synthetic browser
QA use /scripts/motion/updates-preview.html?theme=dark (or theme=light&width=380)
on localhost:5174. No version bump, tag, push or release was made.

**Final live status.** Clean dev restart with VITE_ORBILAP_PREVIEW_UPDATE=1
succeeded; Tauri finished the native build in 0.53 seconds and fresh native PID
1729 is running under the independent launchd supervisor. Vite returns HTTP 200
on 5174. Served SettingsModal includes the active synthetic-update flag and
HomeChrome includes UpdateDot. After closing QA tabs, the sole established
client was native WebKit before touching HomeChrome; Vite logged a fresh HMR
update. The latest native app remains running with a fresh unread preview for
the owner's test. Final source checks and the both-architecture security gate
were rerun after the last production-code change and passed.

**Owner acceptance — 28 November 2026.** After testing the local preview, the
owner reported that it worked correctly. This closes the pending owner UI review
for the update-notice feature. The report does not claim a real signed-package
upgrade, physical Intel execution or an explicit OS reduced-motion test. Earlier
automated/security evidence and its limitations remain above. Returned the dev
app to ordinary update discovery by restarting without the synthetic-update
environment flag. This acceptance does not authorize a version bump or release.

Post-acceptance normal dev restart passed: Vite returned HTTP 200 on 5174,
Tauri finished the build in 0.50 seconds, and fresh native PID 15116 remains
running. Served environment no longer enables VITE_ORBILAP_PREVIEW_UPDATE.
Only the task record and dev runtime changed; the prior passing 517-test,
TypeScript and security results are retained, with no new source behavior.

# Configurable global panel shortcut

2026-11-28 · Review (interactive native UI/device verification outstanding)

**Acceptance criterion.** Settings → General lets the owner enable/disable a
global panel shortcut and record a different combination. The selected key
persists across launches. Registration conflicts or settings-write failures
preserve the previous working choice. Shortcut activation opens the existing
panel immediately; focused home can hide and restore the previous application,
while dialogs/imports/busy flows retain their guards.

**Implementation.** Added the official Rust `tauri-plugin-global-shortcut`,
locked at 2.4.0, with native registration and a narrow main-window recorder/hide
bridge. No arbitrary frontend registration permissions were added. Preferences
are opt-in, default off, with Command–Shift–O suggested. General reuses the shared
Switch/Button/section controls and a horizontal Cancel / Save shortcut action row.
Physical key codes support typing-layout changes. Escape cancels recording;
plain typing, modifier-only combinations and Tab/Escape shortcuts are rejected.
The existing registered combination can be recorded through its native event.
Capture ends on blur, closing/leaving General and webview reload. Settings reset
disables the shortcut and restores the suggested key. Startup registration
failures remain visible in General without preventing app startup.

The existing global Tab blocker was removed so native traversal and Radix focus
traps operate. Home Escape uses the guarded hide path. Repeated presses are
suppressed until release and queued events from disabled/replaced keys are
ignored. App-owned native registration uses reserve-new-before-release-old;
actual persistence failure rolls back the registration. Existing local source,
account changes, update-notice work and dependency security fixes were preserved.
No version bump, commit, release or publication was performed.

**Design.** Applied the existing `emil-design-eng` guidance and `animate` gate.
Keyboard-driven panel opening/capture adds no animation. Shared button geometry,
circular icon controls, theme tokens and pointer/reduced-motion behavior remain.
DESIGN.md records the new setting and supersedes earlier Tab suppression.

**Verification.**

- TypeScript passed. All 527 Vitest tests in 47 files passed on the full final
  run. Tests cover physical-key recording, invalid/repeated input, native capture
  of the current combination, enablement, save/cancel, conflict recovery, blur/
  unmount cleanup, nested discard-confirmation Escape handling, API payloads, restored Tab traversal and dialog preservation.
- Locked offline Rust suite passed: 302 library tests and 8 integration tests;
  10 opt-in library tests ignored. The isolated-environment child test also passed.
  Registration regressions exercise conflicts, replacement, actual settings-write
  failure rollback, unrelated settings preservation and repeat/disabled events.
- `cargo check --offline --locked` passed for the host and for
  `x86_64-apple-darwin`. Physical Intel execution was not tested.
- Native OS registration smoke tests used an isolated private temporary data
  directory and synthetic provider homes. In the real Tauri native process,
  enable registered Control–Option–F18; a separately reserved Control–Option–F19
  caused a conflict without changing the old registration/settings; changing to
  Control–Option–F20 released F18; disabling released F20. Re-enabling F18 persisted
  and a fresh native process registered it on startup, then disabled it successfully.
  Both processes exited 0 and reported `passed: true`. Temporary debug-only
  instrumentation was removed before the final source build/dev restart.
- `pnpm run test:security` passed 19/19. `pnpm run security:check` passed JS audit,
  redacted working-tree/history scans, IPC/CSP/updater policy and the resolved
  Apple Silicon/Intel dependency audit. It still reports other-target findings
  involving zip, chrono, proc-macro-error, zbus_names/zvariant, glib and a yanked
  async-executor outside the supported macOS build trees. No security release
  approval or claim of complete vulnerability absence is implied.
- Comparable production builds: JavaScript 624,040 → 628,754 bytes (+4,714),
  aggregate gzip 198,382 → 200,172 (+1,790). CSS unchanged at 223,917 bytes
  (38,208 aggregate gzip). No frontend dependency or bespoke CSS was added.
- Clean `pnpm run dev:restart` succeeded. Vite returned HTTP 200 on 5174,
  served the new control source and Tauri recorded `Finished dev profile`.
  Fresh debug app PID 31670 was observed and is left running. Established
  WebKit connections to 5174 were present before touching the component for HMR; a fresh
  `hmr update /src/index.css, /src/components/PanelShortcutSettings.tsx` was logged.

**Verification limits.** Computer Use could not target the standalone dev app:
Orbilap's installed bundle ID was ambiguous and the debug path/dev ID were rejected.
Both browser-preview entry points returned `native pipe closed before response`.
Consequently no native visual inspection in both themes, live browser snapshot,
physical global keypress from another application or previous-application focus
restoration was independently observed. Unit/native registration results do not
substitute for those interactive checks. No real account credentials were changed
for QA. This task remains Review for the stated native/device checks.

**Owner check.** In the DEV tray panel open Settings → General → Keyboard
shortcut. Enable it, return to an editor and press Command–Shift–O. Home should
open instantly; a second press on home should hide it and return focus. Reopen
Settings, click the combination, record a different modified key and Save shortcut.
Check it works and the old key no longer triggers Orbilap. Cancel another recording,
then disable/re-enable and relaunch to check persistence. A shortcut pressed with
a dialog open must preserve it. Check the control at tray width in both themes,
Tab/Shift+Tab, Escape and reduced motion. Keep the setting off if not wanted.

# Left-click native tray menu

2026-11-28 · Review (interactive native check outstanding)

**Request and acceptance.** Match the owner's Telegram screenshot: left-click
on the menu-bar icon opens a native menu containing Show Orbilap and Quit.
Show Orbilap opens/focuses the existing mounted panel. Quit exits through the
existing quit_app path. This owner request supersedes direct left-click toggling.

**Implementation.** Tauri's existing native Menu/MenuItem APIs supply the menu;
no dependency, permission, frontend, account-data or version change. Removed the
superseded toggle helper. Applied emil-design-eng and animate's frequency gate:
retain OS-provided appearance, keyboard/dismissal and motion behavior, with no
custom animation. The optional global shortcut remains a direct panel entry.

**Verification.** pnpm exec tsc --noEmit passed. pnpm exec vitest run passed all
527 tests in 47 files. cargo check --offline --locked and cargo test --offline
--locked passed (302 library tests, 8 integration tests, 10 opt-in tests ignored).
The initial concurrent checks were interrupted by dev:restart's project-process
cleanup; the complete checks above were rerun after restart and passed.
pnpm run dev:restart succeeded, Vite returned HTTP 200 on port 5174, the native
log recorded Finished dev profile and Running target/debug/orbilap, and fresh
native PID 41749 was running. No src/ changes, so served-source/HMR checks do not
apply to this Rust-only change. No production frontend bundle delta.

**Limits and owner check.** Computer Use could not target the native dev process:
the bundle identifier was ambiguous between installed/mounted bundles, the debug
executable path was rejected, and the app-name query timed out. Consequently
actual menu presentation, Show/Quit selection, keyboard dismissal, both themes
and reduced-motion behavior remain unobserved. Click the DEV menu-bar icon,
choose Show Orbilap, reopen and dismiss with Escape, then choose Quit and verify
exit. Restart with pnpm run dev:restart afterward to leave development running.
No release or publication performed. Existing unrelated working changes preserved.

# Local shortcut test package

2026-11-28 · Review (owner installation and physical shortcut test outstanding)

**Acceptance criterion.** Produce a fresh installable local Apple Silicon build
from the current pending source for the owner's test, preserving version 1.0.4,
installed apps/account data and the public release.

**Scope.** Configurable global panel shortcut, pending quiet update-discovery
changes and existing account/quota UI fixes. Floating usage is still a proposal
and is not included. No version bump, commit, push, tag, install or publication.

**Verification.** TypeScript passed, all 527 Vitest tests in 47 files passed,
302 Rust library and 8 integration tests passed (10 opt-in ignored; isolated
child environment check also passed), 19 security/script tests, 8 release helper
tests, frozen dependency install and release configuration check passed. Fresh
security gate passed for both supported macOS architectures; other-target
findings and manual verification limitations are in the dated security report.
Rechecked picomatch advisory/npm: advisory withdrawn, 4.0.7 remains latest and
already resolved. No expired exception was used.

The first packaging process was interrupted by a separate dev restart, and a
concurrent gate script test was interrupted. Complete reruns passed. To preserve
a stable candidate, the successful build used a fixed separate source snapshot
with every build-input SHA256 matched to the tested working tree. The snapshot
was removed after artifact verification; no temporary QA source remains.

**Artifact.** `release-artifacts/local-test-20261128-102737/Orbilap_1.0.4_local-test_AppleSilicon.dmg`
(7,038,816 bytes). SHA256: `daad53dcbbf72a6c0b37b264d7ced74ef0d82007120a7e785371968928194f28`.
DMG integrity and strict deep ad-hoc signature verification passed. The mounted
app is arm64 only, reports 1.0.4, contains Assets.car/icon.icns and matches the
built executable byte-for-byte. The read-only verification mount was detached.
Input hashes, provenance, checksum and local test notes accompany the DMG.
This local artifact is not notarized and has no signed updater archive.

**Owner check.** Quit the older installed production Orbilap before opening the
fresh copy, to prevent single-instance forwarding. Open the DMG and copy/run
Orbilap.app. Settings → General → Keyboard shortcut defaults off with
Command–Shift–O suggested. Enable, record/change/save, cancel a new recording,
disable/re-enable and relaunch. From an editor, test opening/focused-home hiding
and return of focus; a dialog must remain intact. Check both themes and Tab.
The package uses the normal production account/settings location; do not run
two production copies together. The separate DEV app may remain running.
Physical input/focus return, native visuals and owner installation remain for
review because UI automation could not independently verify them.

Final local-package handoff: security gate and release configuration check passed
after recording the artifact. Fresh native dev PID 45537 was observed after
`Finished dev profile` (5.58s); Vite returned HTTP 200 on port 5174 and the
launchd supervisor remained independent. The latest native dev app is running.
Final build-input hashes still match the verified package candidate.

# Quit-only menu-bar menu

2026-11-28 · Review (physical native menu check outstanding)

Owner request: left-clicking the menu-bar icon must show only Quit.
Removed Show Orbilap and its menu handler; retained the existing native menu
and quit path. Updated DESIGN.md. Applied emil-design-eng and animate guidance:
retain native styling, keyboard navigation and system motion; no custom animation.

Verification: TypeScript passed; 533 Vitest tests in 48 files passed.
cargo check --offline --locked passed; locked offline Rust suite passed
(308 library and 8 integration tests; 10 opt-in ignored).
Initial test runs were interrupted by dev restart; complete reruns passed.
Final pnpm run dev:restart succeeded; Vite HTTP 200 on 5174,
Finished dev profile and Running target/debug/orbilap observed, fresh PID 63910.
No src/ changes or production bundle change.
Native computer APIs are unavailable in this session, so actual menu display,
keyboard dismissal, both themes and Quit selection remain unverified.
Owner check: click the DEV tray icon and confirm the single Quit item.
Existing unrelated work preserved; no release or publication.

# Restore normal tray click to open the panel

2026-11-28 · Review (physical native interaction check outstanding)

Owner clarification supersedes the preceding quit-only left-click behavior:
normal left-click opens/focuses the existing mounted panel; right-click shows
only Quit. Disabled native menu on left-click and restored the left-button-up
handler using show_panel. Quit and existing panel state remain unchanged.
Updated DESIGN.md; native styling/motion retained per emil-design-eng/animate.

Verification: TypeScript and all 533 Vitest tests (48 files) passed.
cargo check --offline --locked and cargo test --offline --locked passed
(308 library, 8 integration; 10 opt-in ignored; isolated child test passed).
pnpm run dev:restart succeeded; Vite HTTP 200 at 5174, native Finished dev
profile and Running target/debug/orbilap observed with fresh PID 69897.
No src/ change, so frontend served-source/HMR checks do not apply.
Native computer APIs are unavailable; physical left-click opening, right-click
menu, theme/keyboard dismissal and Quit selection remain owner checks.
Latest native dev app left running; no release or publication.


# Floating usage window and local test package

2026-11-28 · Review (owner physical drag/device verification outstanding)

**Acceptance criterion.** Settings → General enables/disables an optional compact
floating usage window and chooses Codex, Claude or Antigravity. The surface follows
the selected service's live active account in the current workspace and reuses
Menu bar limit selection, ordering, remaining/used wording and plan defaults. It
stays above ordinary applications without taking focus, moves from its header,
opens the existing panel from the readout, and hides without quitting. Preserve
provider behavior and account data; provide an installable local test build.

**Implementation.** The native monitor now publishes a minimal read-only sample
to a lazily created 320×158 secondary webview; no second credential/quota polling
loop is added. It works when the selected menu-bar provider is hidden. Account,
workspace, provider and preference changes invalidate old readings. Missing,
expired and failed readings stay unknown; an explicit empty limit selection is
respected. The window is non-key/non-focusable with macOS all-Spaces and fullscreen
auxiliary behavior. Native orderFrontRegardless avoids focus stealing during
show/refresh. Position uses private storage, flushes on exit and recovers into
available monitor working areas. Hide only persists enabled=false, retaining
service and position. Click preserves existing dialogs and reveals the matching
home card when appropriate. No dependency or app version change.

Applied emil-design-eng and animate: shared home materials/tokens, provider logos,
Switch/Select, Button and Progress, circular Hide button, fixed compact layout,
no new frequent-action animation, shared pointer/reduced-motion behavior. Dragging
has a dedicated mouse-down header, separate from the open button. The final native
drag command is synchronous and label-guarded; its webview still receives only
event listen/unlisten plugin permissions. All account/settings/updater commands
are excluded by the native application boundary.

**Verification.** TypeScript and all 533 Vitest tests (48 files) passed. Locked
offline Rust passed 308 library and 8 integration tests, with 10 opt-in ignored;
the isolated environment child passed. Offline host/Intel checks passed. Tests
cover low positive remaining capacity, unavailable/expired values, event/read
ordering, stale initial snapshots, setting/service preservation, separate open/
hide/drag actions, identity/workspace restrictions, IPC guards and bounds recovery.
All 20 security/script tests and the fresh supported-macOS security gate passed;
other-target findings and manual limits are in docs/releases/1.0.4.security.md.
The picomatch advisory remains withdrawn, and latest/locked npm version is 4.0.7.

Real native QA used an isolated app identity, private temporary data and synthetic
accounts. Actual secondary-webview listen/snapshot/ready IPC succeeded. Native
checks confirmed non-key/non-focused display, all-Spaces/fullscreen-auxiliary flags,
offscreen recovery, position persistence and showing without foreground activation.
Screenshots verified the card in dark and light themes. Clicking the reading opened
the existing main panel. Hide made the surface disappear, persisted false with
provider=claude retained, and left the process alive. Synthetic QA evidence is in
release-artifacts/floating-usage-qa-20261128. Temporary native instrumentation,
synthetic HTML entry point and source harness were removed before packaging.

The fast automated drag gesture did not demonstrate physical movement and AppKit
reported movement completed without beginning. Earlier apparent position changes
came from the bounds-recovery smoke test and are not accepted as drag evidence.
The final header prevents default mouse handling and calls the native drag API;
owner physical dragging remains a required check. Actual fullscreen switching,
monitor unplug/reconnect, native Settings keyboard/reduced-motion behavior, physical
Intel execution and live provider/update installation were not exercised. The
browser-preview transport was unavailable; the secondary native webview itself
was visually inspected. No real credentials were used for QA.

Comparable production bundle totals: JavaScript 628,754 → 636,791 bytes (+8,037),
aggregate gzip 200,172 → 206,484 (+6,312); CSS 223,917 → 226,272 (+2,355), aggregate
gzip 38,208 → 38,665 (+457). Entry routing lazy-loads the floating view and main
application separately. No frontend dependency added. Existing unrelated working
changes, the global shortcut, update notices and current tray behavior are preserved.

**Owner check.** Quit the previous production copy before opening the local DMG.
In Settings → General → Floating usage, enable Show floating usage and choose a
service with an active account in the current workspace. Compare the card against
Menu bar limits; switch account/workspace/service and themes. Drag the header
slowly, relaunch to check position persistence, click a reading to open home, and
use Hide to verify only the floating surface turns off. Re-enable in General.
Check a full-screen app and monitor changes. The separate DEV app remains running.
This is an owner-test build, with no commit, push, tag, installation or publication.


**Packaged result.** `release-artifacts/local-test-20261128-110407/Orbilap_1.0.4_floating-test_AppleSilicon.dmg`
(7,017,664 bytes), SHA256 `c03c41fa06862f47fa253450879b1f0b7702747899597aec4dd9a7376fe0de8a`. DMG integrity, strict deep ad-hoc
signature verification, arm64-only architecture, 1.0.4 metadata, packaged icons
and built/mounted binary equality all passed. The read-only verification mount
was detached. Every recorded build-input hash matched the tested working tree.
The isolated source snapshot was removed after verification. Artifact directory
contains the input manifest, provenance, checksum, test notes and verification logs.

Final clean dev restart passed: `Finished dev profile`, fresh native PID 71715,
Vite HTTP 200 on 5174, served floating settings/controller source and an established
native WebKit connection. Touching the settings component after establishing that
connection produced a fresh `hmr update /src/index.css, /src/components/FloatingUsageSettings.tsx`.
The latest native DEV app remains running. Release configuration, 8 release helper
tests and frozen dependency installation passed. No version bump or publication.


# Floating usage display densities

2026-11-28 · Review (owner physical device checks remain)

**Acceptance criterion.** Let the owner choose a full card, a compact card or a
small floating pill in General settings, save that choice and change the actual
native footprint immediately without changing the service or usage data.

**Implementation.** Added the shared Display Select under Floating usage, editable
while disabled. Full card (320×158 logical points including transparent padding)
remains the migration/reset default. Compact (256×108) keeps account/labels/progress;
Mini (196×52) keeps the service logo, first selected limit and +count of other
limits. The full identity/status/readings remain in the hover and accessibility
summary. Missing/expired readings remain unknown. The circular Hide action stays
visible. The logo serves as Mini's drag handle; reading click still opens home.
Preference validation accepts known densities and falls back to Full for missing/
future values. Snapshot events carry mode, and native creation/repaint resizes
the same unfocused window then recovers its monitor bounds. A mode-only change
repaints cached samples without invalidating generations or waking quota probes.
Provider/enablement changes preserve the selected density.

Applied emil-design-eng and animate to the existing shared controls/materials.
Keyboard selection, native resizing and repeated data updates are immediate with
no new animation; existing motion and reduced-motion rules remain. DESIGN.md and
USAGE_PREFERENCES.md document each density and the native sizes. No dependency,
permission, credential flow, port or app version change.

**Verification.** TypeScript passed; all 537 Vitest tests (48 files) passed.
Locked offline Rust: 310 library and 8 integration tests passed; 10 opt-in ignored;
isolated child passed. Host and Intel offline checks passed. New coverage checks
legacy/unknown preferences, persisted modes, shared readings, empty Mini state,
keyboard mode selection with enablement/service preserved, native-event density
changes, no extra probe/generation invalidation and bounds recovery when enlarging.
20 security/script tests and the fresh supported-macOS security gate passed.
Existing other-platform audit findings remain outside the macOS union.

An isolated QA app used synthetic accounts and separate private storage. The
actual shared General control was operated at 430-point tray width with native
IPC. Full → Compact → Mini and back to Compact were selected by keyboard. Native
samples confirmed sizes 320×158, 256×108 and 196×52, focused=false/visible=true,
identity retained and readings 28/54 unchanged. Mode persisted to the private
settings file with enabled=true/provider=claude. Compact and Mini were visually
inspected in dark/light themes; all readings, +1 and circular Hide fit the native
window. Main readout opening and theme propagation worked. Evidence:
release-artifacts/floating-modes-qa-20261128. Temporary QA entry points, app bundle
and native source hooks were removed before packaging. No real credentials or
installed settings were used for QA.

Actual OS reduced-motion toggling, physical dragging, monitor unplug/fullscreen
transitions and physical Intel execution remain manual checks. The previous fast
automated drag limitation is retained; this task does not claim to resolve it.
The standalone browser transport remains unavailable, but native webview content
and both new densities were inspected directly.

Comparable production totals from the preceding floating candidate: JS 636,791 →
637,999 bytes (+1,208), gzip 206,484 → 206,804 (+320); CSS 226,272 → 227,611 (+1,339),
gzip 38,665 → 38,837 (+172). No added dependency or duplicated asset.

**Owner check.** Settings → General → Floating usage → Display offers Full card,
Compact and Mini. Switch while enabled and while disabled, change service and
relaunch to check preservation. Mini uses the first selected Menu bar limit;
+count indicates more. Hover for all readings; drag its logo; click the reading
to open the existing panel. Check Full near a screen edge after enlarging Mini.
The former local DMG predates these modes; use the new local package or current
DEV app. No public release, commit, tag, push or version bump is authorized.

Final source checks repeated after removing synthetic QA hooks: TypeScript, all
537 frontend tests, 310 Rust library and 8 integration tests and both architecture
checks passed. Fresh security gate passed with the same outside-target findings.
Clean dev restart built successfully in 9.34 seconds with fresh native PID 91991,
Vite HTTP 200 on 5174 and a connected native WebKit client. Served settings include
the Display picker and served preview includes Mini. HMR logged a fresh index.css
update after touching the settings source. Release configuration and helper tests
passed. Latest native DEV app is left running.

After touching src/main.tsx with only the native WebKit client connected, Vite
logged `hmr update /src/main.tsx, /src/index.css` at 11:50:43 Tehran. The mode
implementation is live in the latest dev webview.


Local display-mode DMG: `release-artifacts/local-test-20261128-115025/Orbilap_1.0.4_display-modes_AppleSilicon.dmg`
(7,025,892 bytes), SHA256 `a88b47e9d73cf64944b7d8a55b1113b2ce5b2854073f78f01cca875f0f153840`. DMG integrity, strict deep ad-hoc
signatures, arm64-only architecture, 1.0.4 metadata, icon assets, mounted/built
binary equality and build-input SHA256 equality passed. Mount detached; immutable
source snapshot removed. Verification/provenance/input hashes/checksum/test notes
and logs accompany the artifact. This package is not notarized and contains no
signed updater archive. No installed app or account data changed; no publication.


# Visual floating-display picker

2026-11-28 · Done (local native verification)

**Acceptance criterion.** Show what Full, Compact and Mini look like before the
owner chooses a display, including while the floating surface is disabled.

Replaced the mode Select with shared visual RadioOption controls. All three
production-card previews appear together, with name, description, selected radio
mark and clearly labeled sample data. Samples use the chosen provider logo and
current theme. FloatingUsagePreview gains a decorative mode with span controls;
shared Progress supports inline markup so preview radios contain no nested
buttons, focus stops or invalid block controls. Clicking anywhere on the sample
selects its density; arrow keys/Space and shared disabled/focus states apply.
It preserves the existing saved mode, service and enablement contract and does
not create windows, invoke IPC, fetch quota data, or enable the floating feature.
Existing normal RadioOption/Progress use keeps its prior markup and behavior.

Applied emil-design-eng and animate to the changed settings/shared surfaces:
reuse home tokens, native-density previews and circular Hide decoration, with
instant selection and no new motion. The shared preview pattern is documented
in DESIGN.md; no new dependency, permission or Rust source change.

**Verification.** TypeScript passed and all 539 Vitest tests in 48 files passed.
Coverage includes keyboard selection, whole-sample selection, disabled locks,
service/enablement preservation, changed logos, no nested/focusable controls and
no native calls from previews. Existing selected/unknown/expired/native-event
coverage remains passing. Full production build, all 20 security/script tests and
fresh security gate passed for both supported macOS dependency trees; existing
other-target findings remain outside the supported build union. No credentials
were used or changed. No dependency or account boundary changed.

An isolated Tauri QA app loaded the actual settings component at tray width.
All three samples fit horizontally and can be compared by scrolling. Dark/light
native screenshots were inspected. Clicking Mini selected it while enablement
stayed off; Up selected Compact and moved focus. The existing shared radio focus,
hover and selected states remained visible; sample controls did not execute.
Evidence is in release-artifacts/floating-visual-qa-20261128. Temporary fixture
entry points, native QA source/binary/app/data were removed after verification.
OS reduced-motion was not toggled; this change adds no animation. Earlier physical
drag/fullscreen/monitor limitations remain for the actual floating window.

Comparable production totals: JS 637,999 → 639,422 bytes (+1,423), aggregate gzip
206,804 → 207,464 (+660); CSS 227,611 → 228,452 (+841), gzip 38,837 → 38,981 (+144).
Samples render the same production component rather than duplicate screenshots
or assets. The setting picker uses local synthetic values marked Sample usage.

**Owner check.** Open Settings → General → Floating usage. Under Display, compare
Full card, Compact and Mini, then click the preferred sample or use arrow keys/
Space. It saves through the existing settings path. Show floating usage stays
under your control. Change Service/theme to see the samples update. The native
floating window still uses your real active account and Menu bar limit selection.

Final clean restart succeeded: native build finished in 11.49 seconds, fresh DEV
PID 4544, Vite HTTP 200 on 5174 and served source includes the visual sample picker.
Only a native WebKit client was established before touching src/main.tsx; Vite
logged a fresh page reload at 12:02:13 Tehran. The latest native DEV app remains
running. Locked offline Rust was rerun: 310 library and 8 integration passed,
10 opt-in ignored and isolated child passed; host/Intel checks passed.


Visual-picker local DMG: `release-artifacts/local-test-20261128-120244/Orbilap_1.0.4_visual-picker_AppleSilicon.dmg`
(7,026,460 bytes), SHA256 `54f723b7bcf97e5b15aae98c3f4b92ffd8a592960e04f3dd6208f03b7affdca2`. DMG integrity, strict deep ad-hoc
signatures, arm64-only architecture, 1.0.4 metadata, packaged icons, mounted/built
executable equality and tested build-input hashes passed. Verification mount was
detached. Immutable source snapshot removed; input/provenance/checksum/test notes
and verification logs accompany the artifact. Not notarized; no updater archive,
installation, version bump, commit, tag, push or publication. Latest native DEV
PID 4544 and HTTP 200 on 5174 were verified at handoff.


# Combined Display settings and circular floating badge

2026-11-28 · Review (owner native device checks remain)

Owner asked to combine Menu bar and Floating settings, retire Full/Compact, and
add a round provider/short-limit/percentage badge. Chose the short tab name Display.
It retains internal menu-bar routing, with one TabsContent containing workspace
Menu bar controls followed by the machine Floating section. General no longer
contains floating settings. Mini (196×52) and Badge (100×100 including padding)
are the only options. Native serde migrates removed or unknown modes to Mini;
reset/default also uses Mini. Badge shows the provider mark, 5h/1w label and value;
its logo initiates dragging, reading opens home, and Hide appears on hover/focus.
Full identity/readings remain in the tooltip/accessibility summary. Preview samples
reuse the production renderer and preserve enablement/provider when chosen.

Applied existing emil-design-eng and animate guidance: shared visual RadioOption,
home tokens, circular geometry and immediate selection, no new motion/dependency.
Native synthetic fixture at tray width was visually checked in dark/light. Badge
selection preserved the off toggle. Fixture source, native harness and private
synthetic storage were removed. Evidence: release-artifacts/badge-qa-20261128.
Actual native badge focus/drag/fullscreen/monitor transitions remain owner checks;
visual fixture results do not substitute for those. No real credentials used.

Tests cover integration in Display, absence of retired options, preserved service/
enablement, short weekly label/percentage/provider, legacy migration and cached
mode-only changes. No public release, version bump, installation, commit or push.
This task updates the local dev source; previous DMGs retain their prior UI.

Verification completed: TypeScript, 540 Vitest tests (48 files), additional App
integration rerun (83 tests), locked offline Rust (310 library +8 integration,
10 opt-in ignored, isolated child passed), production build, 20 security/script
tests and both-macOS security gate passed. Other-platform findings remain outside
the supported build union. Dev clean restart finished in 12.58 seconds with fresh
native PID 15534 and Vite HTTP 200 on 5174; served source includes Display/Badge.
Latest native dev remains running. Production totals: JS 639,422 → 639,261 bytes,
gzip 207,464 → 207,730; CSS 228,452 → 228,644, gzip 38,981 → 39,010. No dependency.

Native WebKit connections were established before touching src/main.tsx for the
final live-source check; Vite logged the resulting HMR/reload.


# Always-visible multi-service floating circle

2026-11-28 · Review (owner physical device checks remain)

**Acceptance.** Display all selected provider logos and percentages together on
one circle, with no expanding menu or additional reveal action. One provider
uses a 60-point visible circle/28-point logo. Two or three use 76 points (88-point
native frame including padding), with two readings side by side or three in a
triangle. Reading values retain independent expiry, unknown states and direction.

Removed radial rendering, expansion state/timers/animation, native expand command,
permission allowlist entry and temporary position anchor. The only size change
occurs when selection changes between one and multiple providers. The entire
shared Button opens the existing panel; logo mouse-down retains native dragging.
A tooltip/accessibility description retains provider/account/limit information.
Settings previews use the same static renderer and independent service switches.
No Mini, +count, center Orbilap hub or extra explanations were introduced.
Applied emil-design-eng and animate: static frequent readings, shared materials
and circular Button, with no new animation. DESIGN/usage instructions updated.

**Native verification.** Isolated synthetic Tauri fixture rendered the production
component at tray width in dark/light, for one, two and three services. Adjusted
upper triangle spacing after observing touching numbers; final light/dark samples
show separate percentages. Evidence: release-artifacts/fixed-orb-qa-20261128.
Temporary native source, app, synthetic data and HTML/TSX entry were removed.
Fixture checks establish appearance, not actual monitor transitions or physical
dragging. Real account data was not used. Prior device limitations remain.

**Checks.** TypeScript passed; 535 Vitest tests (48 files) passed. Tests cover all
three simultaneous readings, one real button, no expand invocation, unknown and
expired values, selected-provider updates and native fixed sizes. Security/script
suite (20) and fresh both-macOS security gate passed; existing other-target audit
findings remain outside the macOS union. Rust first full rerun had an unrelated
time-budget timing assertion in antigravity automatic_budget_is_shared_across_requests_and_includes_response_body;
first failure retained at /tmp/orbilap-fixed-rust-first-failure.log. Full rerun
results are recorded below. No production code was changed to weaken that check.

Comparable production totals: JS 637,213 bytes (207,055 gzip), CSS 225,749 bytes
(38,589 gzip); no dependency added. Native expansion code and CSS were removed.
No version bump, package, installation, commit, push, tag or public publication.
The previous DMG predates this UI; test the current DEV app in Settings → Display.

Full Rust rerun passed: 312 library and 8 integration tests, 10 opt-in ignored;
isolated child passed. Intel offline check passed. First timing failure evidence
remains retained above; no claim that the timing test's flakiness is resolved.
Clean dev restart built in 9.63s with fresh native PID 77952, Vite HTTP 200 and
served production component containing simultaneous readings. Established native
WebKit connections preceded touching src/main.tsx; Vite logged fresh reload/HMR.
The latest native DEV app remains running. Physical dragging/fullscreen/monitor
transitions remain manual checks.


# Claude synthetic floating test

2026-11-28 · Local demo

Owner requested a test Claude reading. Added ORBILAP_PREVIEW_FLOATING=1 to the
existing independent dev supervisor's explicit environment allowlist. In debug
builds only, the existing synthetic Claude/Codex monitor fixture enables the fixed
floating orb with Codex 68% and Claude 72% remaining. No account/settings persistence
or credential probe is performed by this fixture; normal main UI and Vite native
IPC remain active. Unlike the older CLAUDE page preview, this flag does not alias
frontend native IPC or navigate away from the real app. Ready shows the synthetic
window without needing to persist enablement. Stop the fixture by running plain
pnpm run dev:restart. Release builds do not activate the fixture.

TypeScript, 535 frontend tests, 20 script/security tests and fresh supported-macOS
security gate passed. Locked offline Rust suite/check passed and repeated after
the final Ready change. Existing other-target findings and physical-device limits
remain recorded above. No new dependency, version bump, package or publication.

Final locked Rust rerun passed (312 library +8 integration, 10 opt-in ignored,
isolated child passed). Preview dev restart built in 4.62s with fresh native
PID 82644 and Vite HTTP 200 on 5174. Native WebKit connections were established
before touching main.tsx; Vite pushed a fresh reload. The running dev supervisor
retains ORBILAP_PREVIEW_FLOATING=1 for the owner's visual test. Main real-account
settings are unchanged; menu bar/floating monitor uses synthetic Codex/Claude.


# Compact concentric floating usage rings

2026-11-28 · Review (owner physical device checks remain)

Owner requested removal of logos and nested circular progress in logo colors.
The shared production floating component now renders up to three concentric SVG
rings at a constant 60pt visible/72pt native diameter. Codex uses theme-aware
monochrome, Claude the logo coral, and Antigravity blue/green/yellow/red gradient.
Canonical relative service order is preserved, packed outer-to-inner. There is
no larger multi-provider frame. One provider keeps a centered numeric percentage;
multiple providers use arcs with complete values in tooltip/accessibility details.
No extra interaction, popout, modes, labels, logos or count. Ring area remains the
drag target; whole Button opens the existing panel. Unknown/expired readings use
dashed tracks with no progress fill. Readings retain existing remaining/used
semantics and minimum positive remaining percentage. SVG gradient IDs are unique
per instance; settings preview uses the same production renderer.

Applied emil-design-eng and animate: frequent values update without animation,
shared Button focus/material/theme remains and all provider identity/value detail
is available as accessible text, beyond color alone. No dependency or permission.
DESIGN.md/USAGE_PREFERENCES.md/AGENTS.md record the shared pattern.

Native synthetic QA rendered one/two/three ring variants at tray width in dark
and light; tracks, gradient and centered single percentage were inspected. Evidence
in release-artifacts/rings-qa-20261128. Temporary HTML/TSX, native source harness,
app, binary and isolated synthetic data were removed. No real credentials used.
Actual drag/fullscreen/monitor transitions and physical Intel execution remain
manual checks inherited from earlier tasks. No new animation; OS reduced-motion
was not independently toggled. No public release, version bump or package produced.

Tests cover concentric radii/order, per-service arcs, zero vs unavailable, expired
readings, gradient, complete accessible descriptions, single-button behavior and
absence of expand IPC. Host/Intel native sizes now remain 72pt for any count.
The owner-authorized synthetic Codex/Claude demo is preserved in the running DEV
session; normal restart clears it without modifying real account settings.

Final TypeScript and 536 Vitest tests (48 files), locked offline Rust 312 library
+8 integration (10 opt-in ignored, isolated child passed), host/Intel checks, 20
security/script tests and fresh both-macOS security gate passed. Production build
totals: JS 638,088 bytes (207,163 gzip), CSS 225,312 (38,534 gzip). No dependency.

Final preview restart finished in 10.65s with fresh native PID 88853. Vite HTTP
200, served rings source and native WebKit connections were observed. Touching
main.tsx after established native connections pushed a fresh reload. Latest DEV
remains running with synthetic Codex/Claude data; normal restart clears the demo.


# Floating rings became dotted after opening the panel

2026-11-28 · Done (native reproduction and fix verified)

Owner screenshot showed all rings dotted/unavailable. Traced get_state to native
MenuBarMonitor.update replacing the debug fixture settings/profiles with real
settings, clearing synthetic identities. Debug monitor had no real probe worker
to replenish those samples. Fixed by rebuilding the explicit floating-demo
projection per native paint; actual main settings/storage are untouched and the
code is debug-only. Added a regression simulating get_state's settings replacement
and checking Codex/Claude readings survive (32/28 used). This fixes the demo data
loss rather than painting invented progress for missing real readings.

Changed actual unavailable styling from dense dashed tracks to muted continuous
unfilled tracks, with a centered — when every reading is unknown. Real zero still
shows 0% for a single service and remains distinct from unavailable. Added a DOM
regression for all-unknown vs zero. Existing ring colors, dimensions, expiry and
remaining/used semantics stay unchanged. Applied existing emil-design-eng/animate
guidance: quieter empty-state feedback with no spinner or new motion.

Native isolated synthetic QA used the actual secondary webview and real get_state
IPC: observed continuous colored rings, opened main, invoked state reload and
hid main; rings remained visible and colored afterward. Screenshot evidence in
release-artifacts/ringfix-qa-20261128/after-state-reload.png. Temporary fixture,
native source snapshot, app and synthetic data removed. No real credentials or
installed account settings changed. Normal restart clears the floating demo.
Physical drag/fullscreen/monitor limitations remain as earlier.

Final checks: TypeScript, 537 Vitest tests (48 files), locked offline Rust 313
library +8 integration (10 opt-in ignored, isolated child passed), host/Intel
checks, 20 security/script tests, production build and supported-macOS security
gate passed. Existing other-target findings remain outside supported macOS trees.
Production JS 638,129 bytes (207,211 gzip), CSS 225,303 (38,527 gzip), compared
with previous 638,088/207,163 JS and 225,312/38,534 CSS. No dependency added.
No new DMG, installation, version bump, commit, push, tag or publication.

Final preview restart built in 10.68s with fresh native PID 94425, Vite HTTP 200,
served all-unavailable handling and established native WebKit connections. After
touching main.tsx Vite pushed a fresh reload. Latest DEV remains running with the
Codex/Claude synthetic projection now preserved across real state reloads.


# Antigravity floating demo ring

2026-11-28 · Local demo

Owner requested Antigravity in the active synthetic floating test. Extended only
floating_demo() with a synthetic enrolled active Antigravity identity, an explicit
Gemini 4 Carbon · Weekly limit and 40% used/60% remaining sample. Canonical selected
providers now include Codex, Claude and Antigravity. The older Claude page fixture
is unchanged. The existing per-paint debug projection preserves all three readings
across real get_state reloads without writing account/settings or probing providers.
The regression now checks three identities and the Antigravity value. Production
code and frontend bundle are unchanged; no dependencies, permissions or version bump.
No real provider accounts or credentials were used or changed. Keep the existing
ORBILAP_PREVIEW_FLOATING=1 dev session; plain dev:restart clears the synthetic demo.

Validation passed: TypeScript, 537 frontend tests (48 files), locked offline Rust
313 library +8 integration (10 opt-in ignored, isolated child passed), host check,
20 script/security tests and supported-macOS security gate. Existing other-target
findings and physical device limits remain documented. No public package produced.

Preview restart built successfully in 3.98s with fresh native PID 97684 and Vite
HTTP 200 on 5174. Latest DEV remains running with three synthetic rings: Codex
68%, Claude 72%, Antigravity 60% remaining. This was a Rust-only fixture change;
served-source/HMR checklist does not apply. No real data changed.


# Permanently black segmented floating progress

2026-11-28 · Local implementation/verification

Owner reported white background on click/theme changes and requested the actual
Antigravity logo palette. During work owner chose one ring divided among services
rather than nested rings. Final renderer assigns each service an equal 1/N arc,
with gaps between services and independent progress within each arc. Two services
get halves; three get thirds. Empty/expired values keep their own muted tracks,
never borrow a neighboring service's reading. True zero draws no round-cap dot.
Codex is white, Claude coral, and Antigravity uses the bundled SVG's exact blue
#3186FF, green #00B95C, yellow #FFE432 and red #FC413D. The gradient maps across
its own progress segment, rather than sampling one small slice of a whole-circle
gradient. Single-service gradient avoids degenerate identical endpoints at 100%.

The shared floating surface now uses fixed black/white/gray material tokens with
explicit hover/active/focus background protection, independent of root theme.
Preserve Button pointer feedback, circular geometry, accessible details, read-only
preview, native dragging and existing click opening. No added animation or action.
Applied emil-design-eng/animate guidance to the corrected shared material. Native
frame and permissions unchanged. No Rust source, dependency or account change.

Isolated native fixture rendered production component with synthetic readings.
Clicked the orb in light theme and observed black background after the action;
switched root theme and observed same black orb in dark. Inspected final segmented
arcs/brand gradient and saved evidence in release-artifacts/segments-qa-20261128.
Temporary source harness, app/binary, fixture entry points and synthetic data were
removed. Instant held-pointer active frame was not independently captured; explicit
active rule is in CSS. Existing physical dragging/monitor/fullscreen limits remain.
No real credentials used. No new DMG or public publication.

Checks passed: TypeScript; all 538 Vitest tests (48 files); production build;
20 security/script tests; supported-macOS security gate. Existing other-target
findings remain outside the supported union. No src-tauri change, so the earlier
passing locked Rust checks remain applicable. Frontend tests cover equal radii,
segment starts/gaps, independent arc lengths, zero/unknown distinction, exact SVG
logo gradient palette and native IPC behavior. Final production bundle totals:
{'js': {'bytes': 638626, 'gzip': 207370}, 'css': {'bytes': 225453, 'gzip': 38567}}. No dependency added.

Clean preview restart succeeded: build finished in 11.43s, fresh native PID 9294,
Vite HTTP 200 on 5174, served segment renderer and established native WebKit
connections observed before touching main.tsx for final reload. DEV remains
running with synthetic Codex/Claude/Antigravity 68/72/60% remaining.


# Center logo and explicit progress endpoints

2026-11-28 · Local native verification

Owner requested the Orbilap mark centered, low test percentages and clearer start/
end boundaries. Reused existing AppLogo inside the ring (28pt, or 22pt plus numeric
value for a single provider). Center remains a native drag target; whole circle
opens the existing panel. No new action. Brighter #444 rail and two small external
#888 markers per segment make full extent visible. Markers at radius 28.5 stay
outside the colored stroke, so they cannot hide a 5% arc. Flat progress caps preserve
true low-value geometry. Black surface and exact Antigravity palette remain.

The explicit debug floating_demo now uses 95% used/5% remaining for each provider
and selected limit. Real readings and the older standalone Claude preview remain
unchanged. Reload-survival regression checks all three 95% samples. Frontend
regression checks the center mark, six endpoint marks and 5% per-segment lengths.
Applied existing emil-design-eng/animate: shared AppLogo/controls, stable static
readings, no animation/dependency. Native synthetic fixture inspected single and
three-service 5% cases in both themes, evidence in release-artifacts/endcaps-qa-20261128.
Temporary app/source/binary and HTML/TSX fixtures removed. No real accounts used.
Physical drag/fullscreen/monitor limitations remain. No new package/publication.

Final TypeScript, 539 Vitest tests (48 files), locked offline Rust 313 library
+8 integration (10 opt-in ignored, isolated child passed), host check, 20 script/
security tests, production build and both-macOS security gate passed. Existing
other-target audit findings remain outside supported macOS trees. Production JS
638,880 bytes (207,648 gzip), CSS 225,821 (38,665 gzip); shared existing app asset
reused, no new dependency.

Preview restart finished in 12.89s with fresh native PID 14370, Vite HTTP 200 on
5174 and served center-logo/endpoint source. DEV remains running with all three
synthetic providers at 5% remaining, preserving real account/settings data.

Established native WebKit connections preceded the final main.tsx touch; Vite
pushed the reload to the live client.


# Transparent center glyph, no endpoint dots, 50% demo

2026-11-28 · Local native verification

Removed all external endpoint dots and their CSS/geometry. Replaced the macOS
tile AppLogo with a shared transparent AppGlyph using the existing Menu bar alpha
mask, tinted white with no extra background. Center contains only this glyph for
any provider count; all percentages remain in tooltip/accessibility text. Preserved
black orb, segmented rails/gaps, exact brand gradients and click/native drag.
Debug floating_demo now sets all selected limits to 50% used/remaining. Real account
data and the old standalone Claude fixture are unchanged. Updated migration/reload
regression confirms all three demo samples remain 50 after settings reload.

Applied existing emil-design-eng/animate guidance: shared brand asset, no decorative
motion, cleaner center and no extra action. Native isolated actual floating window
showed three half-filled segments, the bare white circular glyph and no endpoints;
evidence release-artifacts/glyph-qa-20261128/native.png. Temporary synthetic data,
source/app/binary/HTML fixture removed. No real credentials or installed data used.
Physical dragging/fullscreen/monitor and physical Intel remain owner checks.

Checks passed: TypeScript, 539 Vitest tests (48 files), locked offline Rust 313
library +8 integration (10 opt-in ignored, isolated child passed), host check,
20 security/script tests, production build and supported-macOS security gate.
Production JS 638,609 bytes (207,701 gzip), CSS 225,680 (38,633 gzip); reused
existing alpha-mask asset, no added dependency. No new DMG or publication.

Clean preview restart built in 12.70s with fresh native PID 19113 and Vite HTTP
200 on 5174. Served source includes AppGlyph. Native WebKit connections observed
before touching main.tsx for live reload. Latest DEV stays running with all three
services at synthetic 50% remaining.


# Silver center glyph and rounded progress caps

2026-11-28 · Done (local native verification)

Owner supplied a shaded circular mark and asked to restore logo effect, preserve
shape and round the progress ends. Restored round linecaps while preserving service
gaps/zero handling. Applied a static silver highlight gradient and subtle edge
shadow inside the existing transparent alpha-mask glyph. Source mask is 46×36 with
centered 34×34 alpha artwork; mask dimensions scale both source axes equally so
only transparent padding is excluded, with no stretching/deformation. No new logo
asset, background tile or movement. Existing black orb and 50% synthetic demo stay.
Applied emil-design-eng/animate: static material, existing shared component and no
frequent-action animation. Native isolated actual floating webview visually checked
silver circular center and rounded arcs. Evidence: release-artifacts/silver-qa-20261128.
Removed temporary synthetic harness/app/data/HTML/binary. No real account changes.
TypeScript, 539 Vitest tests (48 files), production build and 20 security/script
checks passed. Rust behavior/permissions/dependencies unchanged. Earlier physical
drag/fullscreen/monitor limitations remain. No new DMG/version/publication.

Production bundle totals: {'js': {'bytes': 638609, 'gzip': 207695}, 'css': {'bytes': 225841, 'gzip': 38726}}. Shared existing mask reused; no dependency.

Clean preview restart finished in 12.88s, fresh native PID 21979 and Vite HTTP
200 on 5174. Served CSS contains silver material; native WebKit connections were
observed before main.tsx live reload. Latest DEV stays running with 50% demo.


# Slightly smaller floating center logo

2026-11-28 · Local adjustment

Owner requested a slightly smaller center mark. Reduced shared AppGlyph from
28×28 to 24×24 points, preserving equal-axis scaling, silver material, center
position, 60pt orb and existing progress geometry. Updated DESIGN.md. Applied
existing emil-design-eng/animate direction: no motion or new pattern. No Rust,
account/permission/dependency change. Current synthetic demo remains 50% for all
services. No package or publication.

TypeScript, 539 Vitest tests (48 files) and production build passed. JS total
638,609 bytes unchanged; CSS 225,841→225,839 bytes. No dependency or asset added.
Served CSS includes 24pt dimensions and a connected native WebKit client was
observed; latest dev is clean-restarted with the prior synthetic preview flag.

Clean restart built in 0.52s with fresh native PID 24195, Vite HTTP 200 on 5174.
Native WebKit connections preceded main.tsx touch; Vite pushed live reload.
Latest native DEV remains running with the 24pt mark and synthetic 50% readings.


# Rounded arc paths, smaller center and per-limit hover

2026-11-28 · Review (native tooltip dwell/OS presentation remains owner check)

Owner reports progress end still flat, asks smaller logo and per-sector limit/value
tooltip. Reduced silver glyph 24→20pt. Replaced normalized dashed circles with
real SVG arc paths and explicit rounded stroke-linecap on BOTH the track and
colored progress. Full-circle geometry splits into two arcs; true zero still omits
fill. Kept service gaps, fixed black material and exact per-arc brand gradient.
Each entire sector gets an 11-unit transparent stroke target and native SVG title
with provider, account, friendly limit name, value and remaining/used direction.
Removed the enclosing HTML tooltip to avoid masking sector titles. Center title
keeps full summary; parent accessible description retains every reading without
adding nested controls. Native titles avoid HTML tooltip clipping in a 72pt frame.
No extra IPC/window creation/resizing, new provider requests or dependency.

Applied existing emil-design-eng/animate: stable frequent quota geometry, shared
materials and no new motion. Native synthetic actual floating view inspected:
rounded rail/progress ends and smaller silver center confirmed. Evidence:
release-artifacts/arctips-qa-20261128/native.png. Removed temporary source/app/binary/
HTML/isolated data. Native OS tooltip dwell/outside-window presentation was not
independently captured; owner should hover each sector to confirm. Tests validate
actual per-sector title text/geometry/round attributes and whole-button semantics.
Earlier physical drag/fullscreen/monitor limitations remain. No real credentials.

Final checks passed: TypeScript, 540 Vitest tests (48 files), production build,
20 security/script tests and supported-macOS security gate. Existing outside-target
findings remain outside the supported union. No Rust production source changed.
Bundle totals JS 638,899 bytes (207,831 gzip), CSS 225,971 (38,754 gzip); no new
dependency/assets. Previous native 50% fixture retained for owner test.

Final dev restart succeeded: native PID 29788, Rust dev build 13.47s; Vite HTTP200
and served floatingArc source verified. Established native WebKit connections on
5174 followed by a fresh frontend HMR/reload after touching the renderer.

# Wider floating ring gaps and solid Antigravity blue

2026-11-28 · Implemented; owner visual review

Owner chose wider gaps with rounded caps and solid logo blue. Increased segment
gap from 4% to 7% of circumference; remaining arc length still determines the
percentage. Kept both track and progress round caps and all tooltip targets.
Antigravity now uses #3186FF; removed unused SVG gradient definitions/useId.
Updated the current design and local rule to preserve this owner decision.
Emil/animate guidance applied: stable frequent usage data, no new motion.

TypeScript, all 540 Vitest tests in 48 files, production build and diff whitespace
check passed. Native dev restart succeeded (PID 32440, build 2.64s). Served source
on 5174 contains 7% gap and solid blue; established native WebKit connections
preceded fresh HMR/reload at 15:11. Debug binary cannot be addressed by Sky;
therefore a new native screenshot was not captured. Owner can inspect the running
50% three-provider demo. No native code, account data or dependency changes.
Production bundle totals: {'JS': (638204, 207560), 'CSS': (225971, 38754)}. Previous JS total 638899 bytes; CSS 225971 bytes.

# Floating Near limit colors

2026-11-28 · Implemented, native owner review

Floating per-limit snapshots now carry warningColor resolved with the existing
Menu bar threshold/color helper and active workspace Near limit toggle. Each
displayed limit uses actual used capacity; remaining display direction does not
reverse thresholds. Below threshold/disabled restores provider hues. Invalid or
expired quota stays unfilled. All changes publish through the existing cached
monitor; no new IPC permissions or credential requests. Debug 50% demo keeps
synthetic identities while following real workspace warning controls, allowing
custom thresholds to be exercised without changing real quota.

Applied existing Emil design and animate frequency gate: static warning tint,
existing round geometry, tooltip details and theme-independent black retained.
TypeScript, 541 Vitest tests (48 files), cargo check --offline --locked and locked
Rust suite passed (315 library + 8 integration, 10 opt-in ignored; child passed).
20 security/script tests passed; security:check passed both macOS architectures.
Existing other-target Rust findings retained, no new dependencies. Production
build passed; no package or release requested. Native visual hover/color review
remains with owner; debug executable is not addressable by Sky.
Bundle totals bytes/gzip: {'JS': (638233, 207550), 'CSS': (225971, 38754)}; prior JS638204/207560 CSS225971/38754.

Final native restart: PID38735, dev build4.55s; served warningColor code on5174,
established native WebKit connections followed by renderer HMR/reload confirmed.

# Settings floating glyph safe paint area

2026-11-28 · Implemented; owner visual review

Owner screenshot reports bottom clipping in Settings preview. Existing mask
expanded the 34x34 alpha bounds to the complete 20pt paint box, leaving no room
for edge antialiasing. Keep visible artwork at20pt but render its proportional
46x36 mask in a24pt non-shrinking box with2pt safe inset. Silver gradient/shadow
and shared preview/native renderer retained. Updated DESIGN. No interaction or
motion changes (Emil/animate stable-data guidance). TypeScript,541 Vitest tests
in48 files, production build and diff check passed. CUA browser connection failed;
Sky cannot address the debug executable, so new native visual verification remains
with owner. No production Rust, dependencies, account data or permissions changed.
Bundle bytes/gzip: {'JS': (638233, 207579), 'CSS': (225979, 38757)}; prior JS638233/207550 CSS225971/38754.

Final dev restart succeeded: PID42957,8.99s build. Served CSS safe mask sizing
verified on5174; native WebKit established before fresh floating.css HMR update.

# Remove floating hover tooltips

2026-11-28 · Owner requested rollback of floating hover feature

Removed per-sector SVG titles, transparent tooltip hit paths, their CSS and center
HTML title. Retained screen-reader description, rounded geometry, warning colors
and native drag/open behavior. Updated current design/user documentation and the
existing regression assertion to require no tooltip titles/hit targets. Emil design
applied to the same surface; no interaction animation needed. TypeScript and
production build passed. No Rust, credential, account or dependency changes.
Production bundle bytes/gzip: {'JS': (638109, 207538), 'CSS': (225868, 38730)}.

Final checks:541 Vitest tests/48 files passed; diff clean. Restart native PID44899,
build0.53s; served source has no titles/hit paths; established native WebKit
connections followed by fresh HMR/reload. Latest demo left running.

# Floating enabled state and active-account eligibility

2026-11-28 · Implemented; owner native visual review

Show floating usage off disables provider controls and dims the decorative preview.
Provider labels/switches and sample segments require a real active account in the
current workspace. Reused activeProviderAccountId with existing account lists,
including the already-loaded Antigravity list (no additional quota requests).
Saved provider selections survive temporary unavailability and toggling another
provider. No eligible selected providers means no native segments and the orb is
hidden; late webview Ready cannot reopen an empty orb. Unknown quota remains
unfilled for eligible active accounts. Existing IPC/private cache unchanged.

Emil/shared Switch disabled styling reused; preview dims statically, no new motion.
Updated DESIGN and usage docs. TypeScript,543 Vitest tests/48 files, production
build, cargo check --offline --locked and locked Rust suite passed (316 library,
8 integration,10 opt-in ignored; child passed).20 security/script tests and both
supported macOS security gates passed; existing other-target findings retained.
No dependencies or account-data writes. Final normal dev restart deliberately
omits the forced synthetic-floating flag so real account eligibility/toggle behavior
can be tested. Sky cannot address debug executable; visual disabled state/real
account switching remains owner review.
Bundle bytes/gzip: {'JS': (638426, 207661), 'CSS': (225987, 38753)}.

Final normal native restart:PID49384,build4.34s. Served controlsDisabled code
verified on5174; established native WebKit connection before fresh settings HMR.

# Independent floating limit selection

2026-11-28 · Implemented and verified with native synthetic Settings surface

Added one limit choice per selected provider beneath its switch, reusing Menu bar
limit rows/model grouping and shared RadioGroup. Saved in private machine
floatingUsage.windows keyed by provider; existing settings retain first Menu bar
limit until changed. Selecting Floating never mutates Menu bar selections.
Unavailable saved choices stay visible and unfilled; selected accounts/workspace
filter stale cached options. Provider eligibility, disabled master/busy controls,
black orb, rounded arcs, Near limit rules and no-hover design retained.

Main-only floating_usage_limit_options plus main-only floating-limit-options-updated
project existing native monitor profiles. No second quota request, credential probe,
poll loop or secondary IPC permission. Floating window is denied the new command.
Normalized provider keys/window lengths/control characters; preferences roundtrip
and cache/error redaction covered by locked Rust tests. Extracted shared limitGroups
to avoid duplicate Menu bar/Floating rendering logic.

Native QA in isolated bundle with synthetic Codex/Claude accounts: actual cached
options loaded, Weekly click changed choice, Left arrow selected5-hour, both themes
rendered and master-off disabled every provider/radio while dimming preview. Local
QA wrapper saved choices to its React state; native persistence/readout are covered
by Rust roundtrip/snapshot tests. No real credentials/accounts used. Evidence:
release-artifacts/floating-limits-qa-20261128/{dark,light,disabled}.jpeg. Removed
temporary bundle/source/HTML/TSX/data and stopped only its PID.

Final TypeScript,544 Vitest tests/48 files, production build, cargo check --offline
--locked and Rust suite passed (317 library+8integration;10opt-in ignored;child
passed).20security/script tests passed; security:check passed Apple Silicon/Intel,
with existing outside-target findings retained. No dependency or version change;
no package/release. Full physical account-switch/monitor scenarios remain owner
checks. Final ordinary dev restart uses real account eligibility.
Bundle bytes/gzip: {'JS': (640272, 208157), 'CSS': (225987, 38753)}; preceding totals recorded in prior task.

Final native dev PID58166,build10.24s. Served RadioGroup/cache-options source
verified on5174; established native WebKit preceded fresh Settings HMR update.
Latest normal native app left running.

# Single-provider floating ring seam

2026-11-28 · Implemented; native visual review outstanding

Owner screenshot showed a closed, ambiguous ring for one provider at 100%.
FloatingUsagePreview now retains the existing 7% circumference gap for one
provider as well, centered at twelve o’clock. Track and fill share the same arc,
so a full reading has distinct round endpoints; partial/zero/unavailable readings
retain the same reserved seam. Settings and native floating reuse this component.
Updated the current design system. Applied emil-design-eng and animate frequency
gate: static data, no added motion or control styling.

Verification: pnpm exec tsc --noEmit passed; pnpm exec vitest run passed all
544 tests in 48 files. pnpm run dev:restart succeeded; native build finished in
0.57s and fresh target/debug/orbilap PID 76292 remained running. Served source on
5174 contains const gap = 7. Established WebKit PID 76386 connection confirmed
before touching the component; fresh HMR update/invalidation and downstream update
were logged at 15:55:33. No Rust, dependencies, versions or security surfaces changed.
Sky could not address the debug app (name timeout, bundle identifier ambiguous);
CUA browser transport failed with native pipe closed. Live browser snapshot and
native visual checks in both themes/focus/pointer remain unverified. Owner check:
with one active provider at 100%, confirm a small black seam at twelve o’clock.

# Single-line limit group labels

2026-11-28 · Implemented; actual tray visual check remains Review

Acceptance: Antigravity Gemini and Claude/GPT model labels and their 5-hour/Weekly
choices stay on one line at the owner's screenshot width. Shared Menu bar and
Floating layout uses content-sized aligned columns and nowrap model labels;
Claude/GPT display copy matches home (Claude & GPT). Full selection keys and
accessible limit names are preserved; ungrouped providers span both columns.
Emil review recorded in DESIGN.md. Static layout correction adds no motion and
leaves shared controls, focus, disabled/pointer and reduced-motion rules intact.

Verification: tsc --noEmit passed; all 544 Vitest tests across 48 files passed;
production build passed. A temporary native AppKit/WKWebView synthetic preview
loaded current Vite CSS/components at 341pt width in dark and light: all four
model labels had one text rectangle, each pair had equal y coordinates, and no
group overflowed. Both Checkbox and RadioGroup variants were checked. Temporary
QA files/executable removed. Native tray automation could not address the debug
app (Sky timeout/ambiguous installed bundle); browser preview service returned
native pipe closed. Actual tray visual, focus and pointer review remains open.

Dev restart passed, native debug PID 77953, Rust dev build finished in 0.51s.
Established WebKit connections on 5174 preceded fresh surfaces.css HMR at 15:56:38.
Served CSS and compact label source verified; latest normal native app left running.
Owner check: Settings → Display → Antigravity in Menu bar and Floating; confirm
Claude & GPT remains one line alongside 5-hour/Weekly in both themes.
Bundle compared with preceding recorded build: JS 640337 bytes /208171 gzip
(+65/+14); CSS 226094 /38786 (+107/+33). No dependencies/version changes.

# Hide provider cards without workspace accounts

2026-11-28 · Implemented; native visual review outstanding

Owner requested hiding the provider card entirely when it has no account.
An omitted Antigravity membership list previously acted like unrestricted
membership in activeProviderAccountId, allowing a local active login to expose
its Floating settings card despite no account in the workspace. Treat missing
Antigravity IDs as empty, consistent with Menu bar membership. Existing Codex
membership and legacy Claude behavior remain. Saved provider choices are retained.
Updated the current design system; applied emil-design-eng and animate frequency
gate, with no added motion or shared-control changes.

Acceptance: a locally active Antigravity account with omitted or empty workspace
membership does not enter Floating's available providers/active accounts. Extended
the existing WorkspaceSettings integration case for omitted membership.
TypeScript passed; all 544 Vitest tests in 48 files passed (maxWorkers=2), and the
22 focused WorkspaceSettings/accountActivity tests passed again. An earlier suite
ran while another chat changed the floating callback contract and failed its
old expectation; the current suite passed with the updated contract. No Rust,
credential storage, provider requests, dependency or version changes in this task.
Native source was served on 5174; established WebKit connection and fresh
WorkspaceSettings HMR logged at 15:58:09. Native visual inspection blocked:
Sky cannot target the debug executable and bundle ID is ambiguous; browser
transport reports native pipe closed. Owner check: open Display with no
Antigravity account in the workspace and confirm its Floating card is absent.

# Consistent Menu bar and Floating settings controls

2026-11-28 · Implemented; native visual review remains Review

Acceptance: both Display sections use matching checkbox marks, labels, provider
icons, active-account identity, spacing, separators, pointer targets and disabled
states. Extracted UsageLimitChoices and UsageProviderChoice, consumed by both
WorkspaceMenuBar and FloatingUsageSettings. Floating receives active account names
from already-loaded workspace lists; no additional data requests. Its existing
one-limit-per-provider contract remains: selecting another replaces the choice,
clicking the selected choice retains it. Visible help explains that constraint.
Menu bar retains independent multiple choices. Preserved cached identity filtering,
saved choices, master-off/busy locking, accessible labels and private IPC scope.

Applied emil-design-eng and animate: reuse shared control feedback, keyboard focus,
reduced-motion and theme tokens; no new motion or dependencies. Current DESIGN
records the shared components and supersedes Floating radio-dot controls.

Verification: tsc --noEmit passed. All 544 Vitest tests/48 files passed, including
updated workspace name projection, checkbox selection/replacement, retained checked
choice, disabled and stale-account cases. Production build passed. Bundle JS
640773 bytes/208320 gzip vs preceding 640337/208171 (+436/+149); CSS
226093/38787 vs226094/38786. Served shared controls verified on5174. Native
WebKit connection preceded fresh UsageDisplayControls HMR at15:58:02, followed by
FloatingUsageSettings and WorkspaceMenuBar updates. Sky could not address debug
executable (name timeout, ambiguous bundle id, executable path invalid); CUA
browser transport returned native pipe closed. Actual tray visual checks in both
themes, pointer/focus and reduced motion remain unverified. No Rust changes in
this task. Existing unrelated work retained. Owner check: Settings → Display;
compare both provider/limit rows, select Weekly in Floating and confirm only its
checkbox is checked; Menu bar choices remain independent.

Final dev restart succeeded after overlapping local dev activity settled. Native
build finished in 4.26s, fresh target/debug/orbilap PID 86143; Vite served the
correct membership fallback on port 5174. Latest native dev app left running.

Final restart limitation: dev:restart successfully started the supervisor, Vite
and a successful Rust dev build (0.50s), but target/debug/orbilap then exited0
and its supervisor stopped. Concurrent native QA processes83339/84937 from
/private/tmp/orbilap-single-full-qa/Orbilap Ring QA.app remained active; these
use the debug single-instance identity and intercept ordinary dev launches.
Preserved that other chat's active QA work. Earlier native HMR evidence above
remains valid; latest ordinary native app could not be left running while that
instance owns the endpoint. Resume with pnpm run dev:restart after QA closes.

## Native visual verification — single-provider full ring

2026-11-28 16:00 Tehran · Native visual acceptance passed

Ran a disposable debug app bundle with a unique QA identifier, isolated private
data directory and existing ORBILAP_PREVIEW_FLOATING mode (no provider probes).
Temporarily restricted the debug fixture to Codex and used=0 (100% remaining).
Restored the exact source bytes after copying the QA executable. The real native
Floating usage window rendered the unchanged shared FloatingUsagePreview at 60pt
inside its 72pt frame. Sky screenshot visibly confirms separated round endpoints
and a clear black seam at twelve o’clock at full fill. Screenshot:
release-artifacts/single-provider-full-qa/native.png. This is native synthetic QA,
not a browser rendering or real account reading. Closed only QA processes and
removed temporary bundles/data; retained the screenshot. Normal dev supervisor
running on 5174, native build succeeded (0.51s). No permanent product source edits.

Repeat verification: TypeScript passed; FloatingUsage tests 16/16 passed. Full suite
542/544 passed: current App Display test cannot find Show floating usage, and
WorkspaceMenuBar Antigravity error text is not visible. These failures are outside
the unchanged ring rendering; full suite is not reported as green. Prior 544/544
result above remains historical. Current native seam visual acceptance is complete.

# Menu bar settings density redesign

2026-11-28 · Implemented; Review for actual tray visual acceptance

Owner asked to reduce Menu bar settings clutter while preserving Orbilap's current
language, using Meng To. No design skill named mengto/Meng To exists in the
available skill roots; the X-writing skill is unrelated. Requested an exact path
asynchronously and continued the independent layout work using the mandatory
emil-design-eng and animate guidance. Do not claim that a Meng To skill ran.
The existing React/Vite/Tauri stack, shared controls and account behavior remain.

Acceptance: Display shows one location at a time, Menu bar or Floating. Keep the
master switch and sample readable, secondary appearance/color settings discoverable
through closed summaries, provider/limit controls available, and choices/focus safe
across navigation and saves. The existing equal-width segmented control changes
only local view state; both surfaces stay mounted and retain their values. Shared
SettingsDisclosure uses native details/summary and DisclosureSummary, theme inset
material, setting typography and focus tokens. No new dependencies or motion.
Keyboard and reduced-motion responses stay immediate. Added saved-state summaries
and updated DESIGN.md, including the superseded Appearance description.

Verification:
- pnpm exec tsc --noEmit passed.
- pnpm exec vitest run: 546 tests / 48 files passed. Added navigation/value retention
  and collapsed-summary checks; adjusted the app entry test to choose Floating.
- pnpm run build passed. Comparable production JS: 640773 → 641732 bytes,
  gzip 208320 → 208563 (+243). CSS: 226093 → 226156 bytes,
  gzip 38787 → 38869 (+82). No version or dependency changes.
- Temporary AppKit/WKWebView fixture rendered the actual SettingsModal and shared
  components with synthetic accounts and mocked IPC, using current Vite source.
  Both themes at 380pt and narrower 341pt: closed/open settings and Floating
  navigation had no horizontal overflow; saved summaries appeared; inactive
  location was hidden; disclosure keyboard focus had a visible 3px shared outline.
  Screenshots reviewed at both widths. This is a renderer check, not the actual
  tray or a physical keyboard/pointer/reduced-motion acceptance run.
- pnpm run dev:restart passed: Vite HTTP 200 on 5174, native dev build 0.53s,
  fresh target/debug/orbilap PID 93284. With fixture processes stopped, native
  WebKit Networking PID 93359 had established 5174 connections before touching
  WorkspaceMenuBar.tsx; fresh HMR update logged at 16:05:31. Served source contains
  Display location, Providers & limits and SettingsDisclosure. Latest ordinary
  native dev app remains running.
- No Rust or security/account-data behavior changed. No release or publication.

Evidence: release-artifacts/menubar-redesign-20261128/ contains synthetic dark/light
closed, expanded and Floating screenshots, WebKit measurements, test/build logs
and comparable bundle totals. Temporary fixture sources and renderer executable
were removed. Preserve the existing unrelated working tree.

Limitations: CUA browser service returned native pipe closed; Sky could not address
the unbundled development app (name timeout, installed bundle ambiguity, debug
path/dev identifier invalid). Actual tray visual/focus/pointer review remains open.
Owner check: DEV tray → Settings → Display; switch Menu bar/Floating, open Appearance
and Limit colors, verify the existing home style in both themes and that saved
selections stay intact. Supply the Meng To design skill path if a specific skill
was intended. The existing system remains the visual reference for this revision.

# Single Limit colors switch

2026-11-28 · Implemented; actual tray visual acceptance remains Review

Owner decision: replace Limit colors disclosure and its multiple levels with one
switch. Only less than 15% remaining turns red; exactly 15% keeps normal colors.
WorkspaceSettings reuses shared setting-row and Switch with accessible help,
busy locking, keyboard activation and existing theme/focus/pointer behavior.
Removed threshold rows and their unused CSS. Menu bar and Floating share the fixed
native rule (>85% used, red #ff453a), independent of remaining/used display mode.
Legacy saved thresholds are retained for compatibility but ignored, including
empty lists. Off restores normal tint/provider colors; expired/unknown limits
cannot escalate warnings. Removed obsolete yellow appearance adaptation.

Applied emil-design-eng and animate frequency gate: no new motion or dependencies.
Updated current DESIGN and usage documentation; no version/release changes.
Acceptance coverage includes pointer/keyboard saves, no disclosure/level switches,
legacy disabled thresholds, strict 85% used boundary, nonfinite values, expiry,
recovery and shared menu bar/Floating behavior.

Verification: TypeScript passed; all 545 Vitest tests / 48 files passed with
maxWorkers=2. cargo check --offline --locked and cargo test --offline --locked
passed (317 library, 8 integration, 1 subprocess; 10 opt-in ignored). Production
build passed; JS 641732 → 640643 bytes, gzip 208563 → 208315; CSS 226156 → 224775,
gzip 38869 → 38661. No security/account-data boundaries or provider probes changed.
No credential fixtures or exports were used. git diff --check passed.

Native UI automation unavailable: node_repl / @oai/sky reports “Trusted RPC service
is not configured: sky”; browser automation is unavailable in this session.
Actual tray visual acceptance in both themes, pointer/focus and reduced motion
remains unverified. Owner check: Settings → Display → Menu bar, confirm one Limit
colors switch and no expandable color settings; enable it and check a reading
below 15% remaining turns red, while exactly 15% and above keep the normal color.

Final dev verification: pnpm run dev:restart succeeded. Native watcher rebuilt in
1.59s and fresh target/debug/orbilap PID 4594 stayed running; Vite returned HTTP200
on port5174 and served the below-15% copy. Established native WebKit Networking
PID4661 connections preceded touching WorkspaceSettings.tsx; fresh HMR update
logged at16:16:09. Final test-only cleanup's focused Rust regression passed.
Latest ordinary native dev app left running. Live browser snapshot unavailable
as described above; served-source/HMR evidence does not replace visual acceptance.

# Remove five static settings helper lines

2026-11-28 · Implemented; actual tray visual acceptance remains Review

Owner requested removal of the five lines shown in screenshots: update-check
schedule, Menu bar sample caption, shortcut description and idle recorder hint,
and refresh interval explanation. Removed those visible lines and their unused
CSS. Keep the sample’s accessible figure label and recording instructions only
while capturing keys. Removed dangling aria-describedby references. Existing
shared headings, controls, action rows, focus and motion rules are retained.
Applied emil-design-eng; no interaction or new motion needs animate.

Verification: TypeScript passed; all 545 Vitest tests / 48 files passed. Existing
sample visibility assertion now locates the named figure. No Rust, account-data,
security, dependency or version changes. git diff --check passed. Native restart
built successfully in 6.90s, fresh debug PID 7274; Vite HTTP 200 served the updated
SettingsModal without either removed line. Established native WebKit Networking
PID 7488 connections preceded touch; HMR logged at 16:18:20 for SettingsModal and
both changed stylesheets. Normal dev app left running.

Visual limitation: Sky display-name lookup timed out, bundle identifier was
ambiguous between installed bundles, and the exact debug executable was rejected
as Invalid app. CUA browser inventory returned native pipe closed, so no live
browser snapshot or actual tray screenshot/focus/pointer/theme review is claimed.
Owner check: dev tray → Settings → General / Display → Menu bar / Updates; confirm
all five lines are absent and shortcut capture still shows its active guidance.

Final restart after stylesheet cleanup: native build passed (0.19s), fresh debug
PID 8780; all three changed TSX modules served via curl on 5174 with removed copy
absent. Native WebKit Networking PID 8833 connected before touching shortcut TSX.

# Fix deadline display to Time remaining

2026-11-28 · Implemented; native visual acceptance remains Review

Acceptance: deadlines use Time remaining for new and existing preferences,
including a legacy Date & time selection. General exposes no Deadline display
section or either option; Clock format remains available and persists.

Removed the settings section and normalized loaded/saved deadline preferences
to remaining. Updated existing preference migration and settings tests.
Applied emil-design-eng and retained shared spacing, controls and interaction
behavior; no new motion requires animate. DESIGN.md records the owner decision.

Verification: TypeScript passed; all 545 Vitest tests in 48 files passed.
The initial test process was stopped by dev:restart's project cleanup; the full
suite then reran successfully. git diff --check passed. Native dev restarted,
Rust dev build passed (0.51s), fresh debug PID 11234. Port 5174 serves the
updated settings without the retired section/options and preferences normalize
to remaining. Native WebKit Networking PID 11320 had established connections
before touching SettingsModal.tsx; HMR update logged at 16:20:29 Tehran.
The latest native dev app remains running. No Rust or dependency changes.

Visual limitation: the display-name UI target resolved to the installed release
(tauri://localhost), so it was not used to validate current source. Exact debug
executable lookup returned Invalid app. Browser inventory returned native pipe
closed before response. Native tray appearance in both themes, focus, pointer
and reduced-motion checks therefore remain unverified.

Owner check: open the dev tray panel → Settings → General. Confirm Color theme
is followed by Clock format with no Deadline display options; account expiry
and reset countdowns should use remaining time, even with a former date choice.

# Move key combination recording into a popup

2026-11-28 · Implemented; actual tray visual acceptance remains Review

Owner requested moving the Key combination action into a popup. General keeps
its saved shortcut button. The existing compact AppModal now contains recording,
validation, paired Cancel / Save shortcut controls and active capture guidance.
Uses shared workspace-action-popup, workspace-form, Button and action-row without
new CSS, dependencies or native IPC. Applied emil-design-eng and animate; reuse
existing modal motion and reduced-motion behavior, with no recording animation.
Focus moves to the enabled recorder after the capture bridge is ready and returns
to the trigger on cancellation. Escape/blur cannot dismiss while saving. Conflict,
invalid input, native recorded combinations and listener teardown remain covered.

Verification: TypeScript passed; all 546 Vitest tests / 48 files passed with
maxWorkers=2. Locked offline Rust check and suite passed (317 library, 8 integration,
10 opt-in ignored). No Rust, security/account-data or version changes. Native dev
restart built successfully in 4.91s, fresh PID 13157; served TSX includes the popup.
Native WebKit Networking PID 13317 had established connections on port 5174 before
HMR updated PanelShortcutSettings at 16:21:42. Final restart follows layout reuse.

Native UI limitation: Sky display-name lookup timed out, bundle identifier is
ambiguous and the exact debug executable is rejected as Invalid app. Browser
inventory reports native pipe closed. Actual tray appearance in both themes,
focus/pointer/reduced-motion and live browser snapshot remain unverified. Owner
check: tray → Settings → General → Key combination, record a combination and
Cancel or Save shortcut; verify the popup closes and General keeps the saved key.

Final verification: restarted latest source; native build finished in 0.18s and
fresh debug PID 15171 remains running. Vite returned HTTP 200 and served both the
popup title and shared workspace-form layout. Established WebKit connections
confirmed before final HMR touch. Focused popup tests passed (8/8) after layout
reuse; full suite result above remains applicable.

# Always include reset predictions and show a home sample

2026-11-28 · Implemented; native visual acceptance remains Review

Acceptance: remove Include predictions from Usage settings; eligible forecasts
remain visible with reset updates enabled even for legacy false preferences.
Show a dismissible 40% sample in the development home Codex section, clearly
labeled Preview · Sample data. Keep the real reset master switch and live-data
validation. Packaged builds do not mount the sample.

Applied emil-design-eng and animate: reused the home notice, shared circular
close Button, focus recovery and existing pointer-only snapRemoval; keyboard
and reduced-motion dismissal stay instant. No new styles, motion or dependencies.
Legacy preference fields remain compatible but no longer control forecasts.
Sample requests no provider data and does not write real reset dismissals.

Verification: TypeScript passed and all 546 Vitest tests in 48 files passed.
Restarted dev through dev:restart; native build finished in 0.17s, fresh debug
PID 16438. Vite serves updated notice source on port 5174. Native WebKit
Networking PID 16571 had established connections before touching the notice;
Vite recorded its HMR update at 16:23:33 Tehran. Native dev remains running.
UI verification was blocked: native automation timed out by app name, bundle
identifier was ambiguous, debug binary path was rejected; browser automation
failed with native pipe closed. Both-theme visual, pointer and native keyboard
checks therefore remain Review. No Rust or account-data changes.

Owner check: open the dev tray home and inspect Possible reset / 40% chance /
Preview · Sample data above Codex accounts. Its close button dismisses only the
sample. Settings → Usage has Show reset updates and no Include predictions.

Final post-change verification: TypeScript and all 546 tests passed again. Final
dev restart built in 0.59s with fresh debug PID 18164; Vite returned HTTP 200.

# Remove the accepted reset preview

2026-11-28 · Done (owner accepted the preview)

Owner requested removal after visual review. Removed the development home sample,
its fixture/preview-only component branches and its dedicated test. Live forecasts
remain enabled independently of legacy Include predictions preferences. Existing
home styling, circular dismiss control, focus and reduced-motion behavior remain.

Verification: TypeScript passed. Full Vitest run: 545 passed, two failures in
PanelShortcutSettings.test.tsx (disabled shortcut trigger and saved recorder text),
which is outside this change; all reset/account/settings suites passed. Other
workspace edits continued during this run. git diff --check passed. Requested
native dev restart; a subsequent dev supervisor restart completed a 4.74s native
build, fresh PID 21460. Vite served the notice with HTTP 200 and no Sample data.
Native visual automation remains unavailable from the preceding attempt; owner
accepted the sample before removal. Owner check: open tray home; sample is absent,
real valid reset outlooks still appear.


# Remove Clock format and fix exact times to 24-hour

2026-11-28 · Implemented; native visual acceptance remains Review

Acceptance: General has no Clock format or AM/PM/24-hour selector. Exact
timestamps use 24-hour time, including old saved 12-hour preferences.
Removed the settings section and normalized loaded/saved timeFormat to 24h.
Updated existing settings and migration tests; DESIGN.md records the decision.
Applied emil-design-eng; shared section spacing retained, no new motion.

Verification: TypeScript and git diff --check passed. Initial Vitest run
passed all 547 tests / 48 files but exited with a React scheduler callback
after jsdom teardown in CliProviders.test.tsx; full rerun recorded below.
Native restart succeeded, dev build finished in 4.74s, fresh PID 21460.
Vite on port 5174 serves SettingsModal without Clock format/time-format-label
and displayPrefs with the 24h default and fixed load/save values. Native
WebKit Networking PID 21633 established connections before touching settings;
HMR update logged at 16:26:31 Tehran. Latest native dev app left running.
No Rust, dependency, account-data or version changes in this task.

Native visual limitation: exact debug executable lookup returned Invalid app;
browser inventory returned native pipe closed before response. Both-theme,
keyboard, pointer and reduced-motion visual inspection remain unverified.
Owner check: dev tray → Settings → General has no Clock format selector;
exact timestamps in account tooltips and reset notices use 24-hour time.

Full rerun passed all 547 tests in 48 files, exit 0, with no unhandled errors.

# Correct shortcut popup opening and disabled state

2026-11-28 · Implemented; native visual acceptance remains Review

Owner requested matching popup motion, disabling Key combination while Enable
shortcut is off, and showing the saved shortcut when the popup opens. Trigger is
now disabled with the master switch off. Opening initializes the draft from the
saved accelerator, visible even while the capture bridge prepares. Save remains
disabled until a different valid combination is captured. Cancel preserves the
saved key. Applied emil-design-eng and animate with shared controls and motion.

Shared AppModal snapshots opening input modality and passes it to the existing
Dialog content/overlay. Pointer entrance continues if recording starts during
its animation; keyboard-opened dialogs and keyboard exits retain immediate
behavior, and reduced motion retains the existing global suppression. No new
animation/keyframes, dependencies, native commands, provider or credential changes.

| Before | After | Why |
| --- | --- | --- |
| Trigger enabled with shortcut off | Trigger disabled with shortcut off | Owner requirement |
| Recorder starts with placeholder | Saved combination appears immediately | Owner requirement |
| Global keyboard modality can interrupt pointer entrance | Opening modality persists through the entrance | Keep shared popup animation while recording |

Verification: TypeScript passed; 547 Vitest tests / 48 files passed. Focused popup
and AppModal tests passed (17 tests). Locked offline cargo check and cargo test
passed: 317 library, 8 integration, 1 subprocess; 10 opt-in ignored. Diff whitespace
check passed. Native UI automation still rejects the exact debug executable as
Invalid app; both-theme tray appearance/motion and pointer review remain unverified.
Owner check: Settings → General; with shortcut off the combination is disabled.
Enable it, open the combination popup, confirm saved key is visible and opening
animates with pointer input. Record a new key and Cancel/Save to check behavior.

Latest dev restart: native build passed in 0.52s, fresh debug PID 23302. Vite
returned HTTP 200 with disabled trigger / saved draft changes and served all shared
motion metadata changes. Native WebKit PID 23359 connected before HMR touch;
updated source is served on port 5174. Latest native dev app left running.


# Refine the crowded Display tab

2026-11-28 · Implemented; native visual acceptance remains Review

Owner feedback: Display still feels unfinished and crowded. Acceptance: preserve
existing Menu bar / Floating behavior and saved selections, reduce the default
visible limit controls, keep selected limits legible while collapsed and align
preview hierarchy across both locations at tray width.

Reused the existing language and mandatory emil-design-eng / animate skills.
Added the shared compact SettingsDisclosure variant and UsageLimitDisclosure:
provider switches/account identities remain visible, with an initially closed
Limits row showing the chosen window or count. Loading and unavailable summaries
remain legible. Controls stay mounted; opening/reopening does not write preferences
or repeat provider reads. Existing Appearance, colors, account eligibility and
limit-selection rules remain intact. Both previews use one quiet inset stage;
Menu bar uses smaller sample typography without the extra pill frame. Floating
moves its existing preview above providers and removes its duplicate heading.
No new motion, dependencies, native code or account-data behavior.

Verification: TypeScript passed; all 548 Vitest tests / 48 files passed, exit 0.
Existing provider/save/loading tests pass. Added regression verifies collapsed
saved summary, retained checkbox identity/selection/open state through a busy
rerender, no unintended writes and exactly one provider read. Floating's existing
single-limit test now exercises expansion and summary updates while retaining
open state. Production build passed. Comparable Vite builds used current source
and a temporary copy with only this task's changes reversed, retaining earlier
uncommitted workspace work: JavaScript +591 bytes raw / +177 gzip; CSS +263 raw /
+38 gzip (combined gzip +215 bytes). No added dependency or duplicate asset.
Temporary comparison copy removed after measurement.

Native inspection limitation: Sky timed out by display name, bundle identifier
was ambiguous across installed bundles and exact debug executable was rejected
as Invalid app. CUA browser inventory reported native pipe closed before response.
No native screenshot, live browser snapshot, or both-theme/pointer/keyboard/
reduced-motion visual acceptance is claimed. Existing native details/summary
semantics and shared focus/motion rules are reused. Owner check: dev tray →
Settings → Display; in both locations inspect the preview and provider rows,
expand Limits, change a choice, collapse/reopen and switch locations. Confirm
selections stay intact; repeat in both themes and with keyboard/reduced motion.

Final dev verification: pnpm run dev:restart completed successfully. Native build
finished in 0.50s; fresh debug PID 33338 remains running. Vite returned HTTP 200
on port 5174 and served UsageLimitDisclosure, compact SettingsDisclosure, shared
preview styling and the updated Floating source. Established native WebKit
Networking PID 33420 connections were present before touching
UsageDisplayControls.tsx. At 16:37:15 Tehran, Vite logged its HMR update and
propagated updates to FloatingUsageSettings / WorkspaceMenuBar (the shared
PROVIDER_MARKS export causes expected Fast Refresh invalidation). git diff
--check passed. Latest ordinary native dev app left running. No release or
version change. Visual acceptance remains Review as stated above.


# Bring tab bars closer to their content

2026-11-28 · Review

Acceptance: reduce the space below every tab bar consistently, including the
Settings section tabs and Display's Menu bar / Floating selector. Both now use
shared --tab-content-gap: 0.375rem (6px), previously 10px and 16px respectively.
Reuse current home materials and all control geometry and states. Applied
emil-design-eng and animate's frequency gate; static spacing adds no motion.
The existing unrelated working tree is preserved.

Verification: pnpm exec tsc --noEmit passed. pnpm exec vitest run passed all
548 tests in 48 files (19.50s); log /tmp/orbilap-tab-spacing-vitest.log. The first
concurrent test run was interrupted by dev restart; the complete rerun passed.
pnpm run dev:restart passed, native dev build finished in 0.50s and fresh
PID 33338 runs target/debug/orbilap. Vite serves the shared token and both uses
on port 5174. Native WebKit Networking PID 33420 had established connections
before touching surfaces.css; fresh HMR logged at 16:37:02. No Rust, dependency,
account-data or release changes in this task.

Gaps: browser inspection returned native pipe closed. Sky rejected the unbundled
dev executable and the bundle identifier is ambiguous among packaged builds.
Actual tray visual, both-theme, pointer, keyboard-focus and reduced-motion checks
remain Review; no screenshot or live DOM measurement is claimed. Owner check:
open DEV tray > Settings, switch all section tabs, then Display > Menu bar and
Floating. Check the tighter consistent gap in both themes. Latest native dev
app remains running.


# Remove nested Display navigation

2026-11-28 · Implemented; native visual acceptance remains Review

Owner rejected a second tab bar inside Display. Acceptance: keep the outer
Settings tabs, show Menu bar and Floating as titled sections on one scrollable
Display page, retain independent selections and the compact Limits disclosures,
and remove location navigation and its state.

Removed the inner ToggleGroup, displayLocation state and hidden panels. Both
surfaces now render in accessible named sections with home-system typography,
shared divider tone and section spacing. Removed obsolete location-selector CSS.
Kept provider/account eligibility, preview components, save paths and controls.
Applied emil-design-eng and animate: this static layout requires no added motion;
existing keyboard, focus, pointer and reduced-motion behavior remains.
DESIGN.md records the owner's decision and replaces superseded selector guidance.

| Before | After | Why |
| --- | --- | --- |
| Display contains a second segmented navigation bar | Menu bar and Floating are titled sections on one page | Owner rejected nested navigation |
| Only one location is visible | Both locations are directly available | Remove the extra navigation step |

Verification: TypeScript passed; all 548 Vitest tests / 48 files passed, exit 0.
Updated the real App settings test to require Floating immediately inside Display.
Workspace regression verifies both named sections are visible, no location
selector remains, opening Appearance retains the other section's draft, and
render/navigation causes no preference write. Production build and diff whitespace
check passed. Comparable Vite builds immediately before/after this task: combined
JS/CSS 864205 → 864246 raw bytes (+41), 246764 → 246731 gzip bytes (-33).
Removed the temporary baseline output. No dependency, Rust, security/account-data,
release or version change.

Native visual limitation remains from this session: exact debug binary is rejected
by UI automation and browser inventory reports native pipe closed. Both-theme tray
appearance, native keyboard/pointer/reduced-motion inspection and live browser
snapshot are not claimed. Owner check: dev tray → Settings → Display; there should
be no Menu bar / Floating navigation row. Scroll from Menu bar to Floating; expand
Limits and Appearance to edit the existing settings in either theme.

Final dev verification: pnpm run dev:restart succeeded; native dev build finished
in 0.53s and fresh target/debug/orbilap PID 38196 remains running. Vite returned
HTTP 200 on port 5174. Served WorkspaceSettings source contains both section
headings and no Display location / displayLocation / ToggleGroupItem. Native
WebKit Networking PID 38281 had established connections before touching the
changed TSX; Vite logged the subsequent HMR update. Native dev left running.
Live browser/native visual inspection remains unavailable as described above.


# Compact the Menu bar preview

2026-11-28 · Implemented; native visual acceptance remains Review

Owner supplied a screenshot of the Menu bar sample and requested a more compact
section. Reduced its minimum height from 6rem (96px) to 3.5rem (56px), with .75rem
vertical padding. Keep readout size, horizontal spacing, material and shape.
Floating retains its existing preview sizing. Applied emil-design-eng and animate:
static spacing only; no new motion or control behavior. DESIGN.md records the
selection. No Rust, dependency, credential, version or release changes.

Verification: TypeScript and production build passed. Comparable before/after
Vite production bundles changed combined JS/CSS gzip by +39 bytes; temporary
baseline removed. Existing automated suite and native restart results follow.
No new tests for a reversible spacing adjustment. Native/browser visual automation
remains unavailable as recorded earlier in this session; both-theme native visual
acceptance is not claimed. Owner check: dev tray → Settings → Display; the Menu
bar sample should occupy less vertical space with its content still centered.

Full Vitest suite passed: 548 tests / 48 files, exit 0. Native restart succeeded;
Rust dev build finished in 0.53s and fresh debug PID 42476 remains running. Vite
returned HTTP 200 on 5174 and served min-height: 3.5rem. Whitespace check passed.
Native WebKit PID 42568 was connected before touching surfaces.css; fresh HMR
update logged. Latest native dev app left running; visual limitation above remains.


# Reveal provider limits automatically

2026-11-28 · Implemented; native visual/motion acceptance remains Review

Owner requested showing limit choices automatically when a provider switch is
enabled, with an animation and without a separate Limits action, in both Menu
bar and Floating. Removed UsageLimitDisclosure and its compact SettingsDisclosure
variant/styles. Enabled providers now mount UsageLimitsReveal around their
existing limit content. Appearance remains an independent disclosure.

Applied emil-design-eng and animate (state indication / preventing a jarring
change): reuse home's 200ms grid-track + opacity transition with --ease-out.
CSS @starting-style animates pointer entry; keyboard modality is captured at
mount so async quota arrivals do not restart motion. Keyboard and reduced motion
have no transition. No hover animation, dependency or extra provider read added.
Provider eligibility, saved windows, one-limit Floating behavior, busy locks,
loading/errors and save paths remain. Switching a provider off removes its
choices and retains the saved selection. DESIGN.md records the new behavior.

TypeScript and production build passed. Before/after comparable production Vite
builds changed combined JS/CSS gzip by -42 bytes; temporary baseline removed.
Updated menu-bar regression enables the provider, checks limits are visible
without another action, checks saved choice and busy state, disables it and
verifies saved choices persist and only one quota read occurred. Floating's
single-choice regression now requires immediately visible choices with no
Limits trigger. Full suite and native restart results follow below.

Native/browser visual automation remains unavailable as recorded earlier; no
both-theme native animation/focus/reduced-motion visual acceptance is claimed.
Owner check: dev tray → Settings → Display; toggle a provider on in Menu bar and
Floating. Its limits should appear below without a Limits button, with a brief
pointer reveal; keyboard and reduced motion should be immediate. Change a limit,
turn provider off/on and verify its saved selection survives.

Full suite passed: 548 tests / 48 files, exit 0. pnpm run dev:restart succeeded;
native build finished in 0.53s, fresh debug PID 45215 remains running. Vite
returned HTTP 200 on 5174 and served UsageLimitsReveal / reveal CSS. Native
WebKit PID 45286 was connected before touching UsageDisplayControls.tsx for HMR.
No release or version changes. Native visual limitation above remains.


# Attach Providers & limits heading to its own list

2026-11-28 · Implemented; native visual acceptance remains Review

Owner reports the heading sits closer to the previous section than its own list.
Group heading/list in shared display-provider-section in Menu bar and Floating:
.25rem internal gap, 1.5rem top separation, heading margin reset. Remove the old
menu-only heading margin. Preserve all controls, provider behavior and existing
reveal motion. Applied emil-design-eng / animate; static grouping adds no motion.
DESIGN.md records the decision. No dependencies, Rust or version changes.

TypeScript and production build passed. Comparable before/after production
builds changed JS/CSS gzip by -54 bytes; temporary baseline removed. Full
suite/native restart checks follow. No new test for a reversible spacing change.
Native/browser visual automation remains unavailable as previously recorded;
no both-theme tray visual check is claimed. Owner check: dev tray → Settings →
Display; Providers & limits should sit close to its provider list with a larger
gap to Appearance/the preview above, in Menu bar and Floating.

Full suite passed: 548 tests / 48 files. Native restart succeeded; Rust dev build
finished in 0.52s, fresh debug PID 47248 remains running. Vite HTTP 200 serves the
shared grouping in both TSX components. Native WebKit PID 47332 was connected
before touching WorkspaceMenuBar.tsx for HMR. Latest dev app remains running.


# Use radio controls for Floating limits

2026-11-28 · Implemented; native visual acceptance remains Review

Owner requested radios because Floating supports one limit per provider.
UsageLimitChoices now supports a single variant using the existing shared Radix
RadioGroup/RadioGroupItem, one group per provider across all model rows. Floating
opts in; Menu bar retains multiple-choice checkboxes. Reuse labels, grouping,
saved keys, cached options, disabled/busy behavior and automatic reveal. Selection
cannot be cleared by clicking the current radio. No new dependency, backend read,
Rust, account-data or version change. Applied emil-design-eng and animate: existing
control and reveal behavior reused. DESIGN.md replaces superseded checkbox guidance.

TypeScript and production build passed. Comparable production Vite JS/CSS gzip
delta: 76 bytes. Temporary baseline removed. Floating regression now verifies
an accessible radio group, no checkboxes, checked state, selecting by arrow key,
retaining the current selection on repeat click, disabled controls and stale
account filtering. Full tests/native restart results follow.

Native/browser visual automation remains unavailable in this session; no native
both-theme/focus/pointer/reduced-motion visual acceptance is claimed. Owner check:
dev tray → Settings → Display → Floating; each provider offers radio limit choices.
Choose one by click or arrow keys and verify only that provider’s selected limit
changes. Menu bar still allows multiple checked limits.

Full rerun passed all 548 tests / 48 files, exit 0, and TypeScript passed. Initial
arrow-navigation assertion ran after synthetic keyup but before Radix’s deferred
focus; the regression now holds ArrowUp through the focus/selection and releases
it afterward. Focused 16-test Floating suite and the full rerun passed. Whitespace
check passed. No production code changed after the successful production build.

Native restart succeeded: build finished in 0.52s, fresh debug PID 50453 remains
running. Vite HTTP 200 serves shared RadioGroupItem controls and Floating single
variant. Native WebKit PID 50536 was connected before the final HMR touch.
Latest native dev app left running. Visual limitation above remains.


# Clarify the radio ring and center dot

2026-11-28 · Implemented; native visual acceptance remains Review

Owner screenshot shows the selected Floating radio as an almost solid light
circle. Shared standalone radios now retain the inset surface inside their
accent outline, with an accent center dot. Keep 16px outer geometry, 1px border,
6px center dot and visible 4px intervening gap; dot size uses .375rem. Both themes
use existing accent/surface tokens. Checkbox and RadioOption treatments retain
their existing rules. No new controls, dependencies, motion, Rust or version
change. Applied emil-design-eng / animate; DESIGN.md records the shared pattern.

TypeScript and production build passed. Comparable before/after production
JS/CSS gzip delta: 46 bytes; temporary baseline removed. No new test for a
reversible contrast-only CSS adjustment. Full tests/native restart results follow.
Native/browser visual automation remains unavailable in this session; both-theme
native visual acceptance is not claimed. Owner check: dev tray → Settings →
Display → Floating; selected radios should have a clear outlined ring, dark/light
surface gap and distinct center dot in both themes, preserving focus/disabled
states and keyboard selection.

Continuation verification: TypeScript passed; full Vitest rerun passed 548 tests
in 48 files, exit 0. Earlier runner session was unavailable after continuation,
so this result comes from a new complete run. pnpm run dev:restart succeeded;
native build finished in 0.59s, fresh debug PID 54799 remains running. Vite
returned HTTP 200 on 5174 and serves the corrected radio surface fill. Existing
production build and +46-byte gzip comparison above remain applicable; no source
changes since that build. Whitespace check passed. Native visual limitation remains.
Native WebKit PID 54896 was connected before touching index.css; fresh HMR
update confirmed. Latest native dev app remains running.


# Remove static limit-selection helper text

2026-11-28 · Implemented; native visual acceptance remains Review

Owner requested removal of Choose one limit and Select a limit. Removed the
Floating one-limit instruction and Menu bar empty-selection instruction. Preserve
loading/no-reported-limits status, accessible labels, radios/checkboxes, saved
choices and automatic reveal. Applied emil-design-eng / animate: copy deletion
only, no new motion or dependencies. DESIGN.md records the decision. No Rust,
account-data, security, version or release change. No new tests for copy removal.
Full suite and native restart evidence follow. Native/browser visual automation
remains unavailable in this session. Owner check: dev tray → Settings → Display;
Floating and Menu bar show limit controls without either helper line.

Verification: TypeScript passed, all 548 Vitest tests / 48 files passed, production
build passed and git diff --check passed. dev:restart succeeded; native build
finished in 0.17s, fresh debug PID 56249 remains running. Vite HTTP 200 serves
both changed modules with neither removed helper line. Native WebKit PID 56317
was connected before the final HMR touch. Native visual limitation above remains.


# Treat duplicate login-file imports as already added

2026-11-28 · Implemented; native visual acceptance remains Review

Acceptance: importing an account already saved in Orbilap shows Added and an
inline existing-account explanation, with the shared success tick, no danger
state or error toast. Repeated identities in the batch are informational too.
Existing accounts stay outside commit selection and repeat verification; mixed
batches continue with new verified accounts only. Browser renewal into an
already-added account uses the same inline treatment. A duplicate-only batch
keeps verification disabled instead of offering Continue with 0 accounts.

Applied emil-design-eng / animate: reuse approved row styling, controls and
static feedback, with no new motion, CSS, dependencies or backend changes.
Regression coverage uses synthetic credentials for saved-only and mixed
saved/new/repeated imports and verifies no duplicate commit or error toast.
Reviewed docs/SECURITY.md import, credential exposure and IPC attack surfaces;
no new credential reads, persistence, probes or capabilities. Native provider
renewal and both-theme visual/focus checks remain unverified: Computer Use
returned ambiguous/invalid app identification and a timeout for the dev binary.
No account credential files were read for testing.

Typecheck and production build passed. test:security passed; security:check
passed for both macOS architectures, retaining reported other-target findings
(zip, chrono, proc-macro-error, zbus/zvariant, glib, yanked async-executor).
Locked offline Rust suite passed: 317 unit tests, 8 integration tests; 10 unit
tests ignored, plus the isolated preference helper check passed.
Latest dev restart succeeded: native build 0.56s, PID 65310; Vite HTTP 200.
WebKit PID 65395 connected on 5174 before the HMR touch.
Full Vitest result and final HMR evidence follow. An earlier rerun was stopped by
the mandated dev process cleanup; the final suite runs after restart.

Owner check: dev tray → Add account → ChatGPT / Codex → Import auth.json; choose
a saved account file and verify. Expect Added and the explanation without an
error toast. For a mixed batch, Continue includes only new accounts.

Final verification: all 549 Vitest tests in 48 files passed, exit 0. Final
TypeScript and git diff --check passed. Vite served the updated import module;
17:03:41 HMR update for App.tsx/index.css followed the established native WebKit
connection. Latest dev app remains running. Native/browser visual inspection
could not be completed with the available app-targeting API; no visual approval
is claimed. Security script logs remain private under /tmp/orbilap-duplicate-*.


# Remove redundant Added text from duplicate import rows

2026-11-28 · Owner screenshot refinement

Removed the separate Added line; retain the shared success tick and the inline
existing-account explanation. Duplicate classification, selection and commit
behavior remain unchanged. Updated the two duplicate-import regressions to
assert Added is absent. Applied existing emil-design-eng / animate guidance:
copy-only removal, no new motion or styles. TypeScript and diff checks passed.
Vite served the updated module; native WebKit PID 65395 was connected when the
17:04:56 HMR update delivered BatchAuthImport.tsx. Owner can reimport a saved
auth.json: only its filename and existing-account explanation should remain
beside the tick, with no standalone Added label or error toast. Full suite and
restart results follow.


# Floating orb edge rendering

2026-11-28 · Implemented; native visual acceptance remains Review

Owner reported extra outlines and an uneven circle in the floating orb screenshot.
Removed the inset body rim and inherited 1px transparent Button border; the
60×60 SVG no longer scales into a 58×58 content box. Inset the gray rail to 4pt
beneath the 5pt progress, avoiding a second antialiased contour beneath the fill.
Shared FloatingUsagePreview serves both settings and native floating window.
Applied emil-design-eng / animate; static correction, no new motion or tests
for this paint-only change. No Rust, account data, capability or release changes.
Native UI inspection attempted through Computer Use: display-name timeout,
bundle ID ambiguous between installed/release apps, debug executable rejected
as Invalid app. Both-theme visual and pointer/focus acceptance remains Review.
Owner check: inspect the floating orb and Settings → Display preview; expect
a clean circular black body and no secondary edge around white/colored progress.
Verification follows.


# Smooth Display disclosures and radio selection

2026-11-28 · Implemented; native visual/motion acceptance remains Review

Owner reports abrupt accordion and radio checked-state transitions. Provider
wrappers now persist across switch changes. Shared SettingsReveal keeps outgoing
content painted for 200ms while immediately inert/aria-hidden, removes it after
collapse, and cancels pending cleanup when reopened. Appearance uses shared Button
with expanded/controls semantics and the same reveal, replacing native details.
Default RadioGroupItem dot is force-mounted, with checked/unchecked opacity and
.7/1 scale transitions (160ms); border color transitions in place. Control sizes,
contrast, saved choices and provider/cache/save behavior remain. No new dependency,
Rust, credential or version change. Applied emil-design-eng and animate: CSS
transitions, --ease-out, 200ms collapse, 160ms radio feedback; keyboard and reduced
motion remain immediate. DESIGN.md records the shared motion change.

TypeScript and production build passed. Before/after comparable production JS/CSS
gzip delta: 357 bytes; temporary baseline removed. Added two regressions for
outgoing content/inert state, rapid reopening preserving draft/node identity,
eventual cleanup, immediate keyboard removal and persistent radio-dot identity.
Updated existing settings tests to open Appearance before accessing its controls.
Initial full run terminated with exit 143 without results; full rerun follows.

Native/browser visual automation remains unavailable in this session. Actual
both-theme motion/focus/pointer and reduced-motion appearance are unverified.
Owner check: dev tray → Settings → Display; expand/collapse Appearance and toggle
provider limits in both locations, including a quick reversal. Radio dots should
fade in/out; keyboard and reduced motion should stay immediate.

Verification: TypeScript passed; all 551 tests / 49 files passed (the existing
workspace includes concurrent uncommitted work). git diff --check passed. Final
dev:restart succeeded, native dev build 0.17s, fresh PID 70017 left running.
Vite serves the updated rail selector on 5174; established native WebKit PID
70077 connected before the final CSS touch and HMR update. Browser inventory
returned no apps/browsers with native-pipe error; live DOM and both-theme native
visual review could not be completed. No visual approval claimed.

Final copy refinement verification: all 551 tests / 49 files passed with exit 0
using two workers (runner launched from /tmp with the project root specified to
avoid concurrent dev-cleanup termination). Initial run passed every test but
reported a React scheduler window-after-jsdom-teardown error; subsequent normal
runs were externally terminated. No production code changes were needed for
that runner issue. dev:restart completed; native build 0.18s and fresh dev PID
70909 remained running. Vite returned HTTP 200; WebKit PID 70956 was connected
before the 17:06:32 App.tsx/index.css HMR update. Native visual inspection was
not repeated; the owner screenshot supplied the refinement.

Final full suite passed: 551 tests / 49 files, exit 0. Two in-project runs were
terminated with exit 143 during concurrent dev restarts; completed rerun used the
same installed Vitest with --root pointing to this repository, launched from /tmp
to preserve it during project process cleanup. Final TypeScript and whitespace
checks passed. Test total includes concurrent workspace tests; no other work
was reverted. Native restart evidence follows.

Final native restart succeeded: build finished in 0.16s; fresh debug PID 72314
remains running. Vite HTTP 200 serves SettingsReveal and persistent radio dots.
Native WebKit PID 72374 was connected before touching settings-reveal.tsx for
HMR. Latest native dev app remains running. Native visual limitation above remains.
# Remove Appearance hover background

2026-11-28 · Implemented; native visual acceptance remains Review.

Owner screenshot identifies the Appearance disclosure hover fill. Shared
SettingsDisclosure hover is now transparent while not pressed, retaining its
inset container, pressed feedback, keyboard focus and reveal behavior in both
themes. Applied emil-design-eng and animate; no new motion or dependency.
TypeScript passed; full Vitest suite passed (551 tests / 49 files, exit 0).
The initial test process was stopped by dev restart; the completed rerun used
the installed Vitest from /tmp with this repository as --root.
Final dev restart built successfully in 0.17s; fresh native PID 78961 remains
running. Vite 5174 serves the exact new hover selector, with native WebKit PID
79036 connected before the CSS HMR touch. UI inspection timed out; browser
inventory returned no browsers and a native-pipe error. Both-theme visual check
remains unverified. Owner check: hover Appearance in Settings → Display; expect
no additional fill while keeping focus and expansion intact.



# Consistent radio marks across cards and inline choices

2026-11-28 · Implemented; native visual acceptance Review

Owner supplied two screenshots showing different selected radio shapes. All
visible radio marks now share ui-radio-mark and RadioIndicator: 16px outline,
1px border, 6px accent dot, inset surface gap, and persistent 160ms reversible
selection feedback. RadioOption retains its whole-row target and selected
background. Keyboard/reduced-motion behavior, disabled and focus semantics stay
shared. Applied emil-design-eng and animate; documented in DESIGN.md. No added
dependency, security boundary, Rust or version change.

TypeScript and git diff --check passed. Full Vitest rerun: 551 tests / 49 files,
exit 0. Initial run was interrupted by project runtime cleanup; completed rerun
launched the same installed Vitest from /tmp with the project root and two workers.
First dev restart encountered remaining project processes; second succeeded.
Concurrent workspace activity restarted dev again; final native build succeeded
in 0.18s and fresh debug PID 78961 was observed. Vite served the shared radio
module (two ui-radio-mark occurrences). Native WebKit PID 79036 had established
connections before the final radio module touch/HMR verification.

Browser/native visual inspection unavailable: inventory returned no apps or
browsers, with native pipe closed. Both-theme tray-width appearance, pointer and
keyboard focus visual review remains unverified. Owner check: Settings → Display
→ Appearance and Floating limit choices should show identical outlined circles
and center dots in both themes. Latest native dev app left running.


# Prevent native dev QA from opening production

2026-11-28 · Diagnosed; QA targeting guard added

Owner reported installed production returning after Quit while testing dev.
Installed PID 74546 started at 17:08:46 Tehran. Completed Codex tool records show
native QA calling sky.get_app_state({app: 'Orbilap'}) at 17:08:51.742 and again
17:11:16.765 (completion timestamps). Name-based native lookup can launch the
installed app. The installed app had no matching LaunchAgent in inspected user
or system LaunchAgents/Daemons; the dev supervisor targets tauri dev and uses
KeepAlive false. No application-code relaunch cause was found in these checks.

AGENTS.md now forbids name/shared-ID/production-path targeting during dev QA.
Require attachment to the identified existing debug process without launching;
otherwise report native UI checks unavailable. No runtime, credentials, user
preferences, release or version changed. Close only the identified installed
production process and preserve dev. Acceptance: future QA must not launch the
installed app; cross-chat adoption and owner observation remain Review.
# Remove Appearance pressed background

2026-11-28 · Implemented; native visual acceptance remains Review.

Owner additionally requested no background while clicking Appearance. Shared
SettingsDisclosure now keeps hover and active backgrounds transparent, retaining
the inset container, keyboard focus and reveal behavior. DESIGN.md updated;
applied emil-design-eng and animate with no new motion. TypeScript passed; full
Vitest suite passed (551 tests / 49 files, exit 0). Vite served the exact updated
selector. Native UI inspection timed out again, so both-theme visual acceptance
remains unverified. Owner check: press Appearance in Settings → Display; expect
no added fill while the section expands and collapses normally.

Final restart verified: native build 0.17s, fresh app PID 82224 running; Vite
5174 serves the selector and native WebKit PID 82279 connected before CSS touch.


Verification: TypeScript passed; full Vitest passed 551 tests / 49 files, exit 0.
Dev restart succeeded, native build finished in 0.17s, fresh debug PID 82224.
Vite returned HTTP 200 on 5174. Installed PID 74546 was terminated; process
inspection after restart found only the debug app. No src/ or Rust changes,
so frontend HMR and Rust checks are not applicable. Native UI automation was
intentionally not invoked because generic lookup caused this incident.
# Restore Appearance disclosure height

2026-11-28 · Implemented; native visual acceptance remains Review.

Owner reports the closed Appearance row is too short. Its declared 3rem
min-height lost to the later .ak-dialog .ui-button rule (36px). Set the existing
--button-min-height token to 3rem on the shared SettingsDisclosure trigger so
both rules resolve to 48px, matching settings rows. Header height is consistent
when open/closed; hover and pressed backgrounds remain transparent. Applied
emil-design-eng / animate; static correction, no new motion or dependency.
TypeScript passed; all 551 tests / 49 files passed, exit 0. Whitespace check
passed and Vite served the exact token change. Native UI inspection timed out;
both-theme visual/focus/pointer review remains unverified. Owner check: inspect
closed and open Appearance in Settings → Display; header should be 48px tall.

Final restart: native dev build passed in 0.17s, fresh PID 84918 left running.
Vite 5174 serves the updated token; native WebKit PID 84991 connected before
touching surfaces.css for HMR verification.

### Owner-requested artifact cleanup · 2026-11-29

Removed regenerable Rust caches from `src-tauri/target/debug/{.fingerprint,build,deps,examples,incremental,bundle}`, the intermediate `debug/liborbilap_lib.rlib`, and superseded release/cross-architecture target directories. Preserved the running `target/debug/orbilap` byte-for-byte and all eight release-artifacts files. PID 1328 remained running; every release-artifacts checksum passed. The next native compilation will rebuild its removed caches.

The portfolio cleanup reclaimed approximately 57 GiB in total; this is a whole-volume free-space delta, not a per-project measurement. Full deleted-path and protected-file evidence is recorded in Product Desk at `products/product-desk/maintenance/artifact-cleanup-2026-11-29.json`. No build or installation was performed.

### Reduce build latency and reuse verified frontend output · 2026-11-29

Implemented: `pnpm build` now fingerprints source/public assets, configuration, lockfiles, installed dependency metadata, Node and build environment; it reuses dist only when all output hashes match. Source/environment changes, missing files or output corruption force TypeScript/Vite. Added a test for invalidation, failure handling and receipt cleanup. Release uses ThinLTO and 16 codegen units; dev/test omit embedded debug symbols. Runtime, signing, updater trust, version and architecture scope are unchanged. Existing owner work was preserved.

Measured on this Mac (ARM64, one local sample per run): Rust release compilation was 62.32 s with full LTO/one codegen unit and 38.05 s with the chosen settings after a release clean, about 39% less; a repeat was 15.48 s. These are Cargo compilation times, not total signed DMG creation times. A clean dev build did not improve (29.05 s vs 27.62 s); current-cache reuse was faster, so no cold-dev speedup is claimed. Frontend first/repeat commands measured 1.45/0.25 s. The stripped release executable increased from 5,287,448 to 11,325,000 bytes; installer size was not measured. Full LTO/16 and ThinLTO/one were also measured and rejected as slower. Concurrent source work and machine load limit benchmark comparability.

Verification: TypeScript passed, all 553 latest UI tests passed, 21 script tests passed, locked/offline Rust tests passed (317 main tests; 10 intentionally ignored; 8 release tests and one auxiliary verifier), and locked/offline cargo check passed. The new dev tray app was restarted on port 5174. No new distribution, version bump, source commit or publication was performed by this task. After comparing profiles, removed the 8 GiB experiment cache and regenerated only current products. Keep the current compiler cache for repeat-build speed, while removing obsolete app/bundle copies and profile experiments.

Timing, checks and limitations: `docs/verification/build-performance-2026-11-29/summary.json` and adjacent logs. Native compilation and localhost response are checked; this tooling change does not claim new manual UI acceptance.

### Restore compact output and add fast test packaging · 2026-11-29

The owner rejected the earlier binary-size tradeoff and requested release/security suites only for a new version or GitHub/public release. Changed the default release profile from ThinLTO/16 codegen units to full LTO/4 codegen units, retaining opt-level=s, panic=abort, dev/test symbol reduction and verified frontend reuse. The matched-source stripped executable decreased from 11,325,000 to 5,370,848 bytes. A real Tauri ARM64 packaged executable measured 5,356,208 bytes and its test ZIP 6,961,106 bytes, close to the pre-optimization size rather than twice as large.

Implemented `pnpm build:test` for a same-version host-architecture app ZIP. It skips security audits, full unit/integration suites, the second architecture, DMG layout and updater publication. It retains changed-source compilation/typechecking and strict signature, CPU architecture, version and archive checks. A changed version relative to an available release-artifacts/latest.json is rejected; new-version/public release paths retain all required gates. The test ZIP replaces the previous one only after verification; failures preserve that previous archive. Generated app/staging/backup directories are removed, and a lock prevents overlapping test packagers. No production app is installed or launched.

Packaging now preserves/restores Cargo's pre-strip linked executable and timestamp around the test bundling operation, leaving only the delivery copy stripped. The first explicit-target build took 53.14 s; the next took 36.60 s before this preservation change. Two unchanged full test-package runs after the change took 1.41 and 1.40 s, with the same 5.36 MB executable and 6.96 MB ZIP. These are local samples, not guaranteed timings after code/toolchain changes. The baseline host Cargo compile with full-LTO/4 took 36.94 s using previously available dependencies; this is not a clean-build comparison.

Validation: focused build-test policy, changed-version guard, failure-preservation, staging cleanup and exact compiler-product/timestamp round-trip tests passed. Real test packaging verified the final ZIP digest, strict signatures, architecture and version; no extracted app or staging remained. Full security/regression suites were intentionally deferred per the owner's decision. Only the current test ZIP and concise verification report remain under local-test-artifacts. Prior published deliverables and source work were preserved. Detailed results are in docs/verification/compact-test-build-2026-11-29/summary.json. This section supersedes the earlier ThinLTO/16 selection and the claim that all test packages require a complete release gate.


### Prepare owner-authorized Orbilap 1.1.1 · 2026-11-30

Owner requested a fresh GitHub publication and tag, explicitly selected 1.1.1,
and changed all future distribution to Apple Silicon only. Updated AGENTS.md,
README, release/security instructions, local-test plan, release assembly and
strict manifest verification. Intel/universal feeds and assets are rejected.
Historical release evidence and provider host-integrity fallback definitions
remain historical/internal implementation data, not a promise of Intel builds.

Candidate includes accumulated Display/menu bar refinements, Floating removal,
expiry sorting and account-scoped reset inventory prefetch. Updater key and
provider credential protections are unchanged. TypeScript, 540 Vitest tests,
24 script tests, 8 release regressions, locked/offline Cargo check and Rust tests
passed (303 unit, 8 integration, auxiliary subprocess; 10 opt-in ignored).
Fresh security gate passed for Apple Silicon. Comparable frontend gzip shrank
247,091 → 244,330 bytes. Download-verification staging now cleans in finally.

Release notes: docs/releases/1.1.1.md; security evidence and remaining manual
verification: docs/releases/1.1.1.security.md. Native UI/actual upgrade limits
require owner acceptance before public publication. Tagged packaging, draft
verification, cleanup and public-download evidence will be recorded at completion.


### Orbilap 1.1.1 published · 2026-11-30

Done: owner accepted the disclosed native visual/provider/actual-install limits,
then publication ran through release:publish --approved on exact tag v1.1.1
(commit 9b77d590624b5684a2ecad58b6eceb1e6328b7d5). The gate repeated security
checks, verified downloaded draft assets and public unauthenticated feed/DMG/
updater downloads. Only darwin-aarch64 ships. Release URL:
https://github.com/amirmahdinezhad/orbilap/releases/tag/v1.1.1

DMG: 7,021,916 bytes; updater: 7,008,567 bytes; arm64 executable: 5,273,904
bytes. Strict signature/version/architecture/checksum checks passed, as did
two consecutive local verifications and tampered-archive rejection. No
verification app/staging directories remained. Final TypeScript, 540 UI tests,
24 script tests, 8 release regressions and locked offline Rust checks passed.
Dev app PID 4913 remains running; native build 2.22s, port 5174 responds and
WebKit PID 5007 was connected when HMR was pushed at 01:23:37. Browser fallback
was observed and preview closed; native UI and actual upgrade remain accepted
limitations, not completed manual checks.

Cleanup removed 243,770,614 logical bytes (244,772,864 allocated), including
the old release-artifacts set, same-version test ZIP, extracted baseline,
Tauri packaging bundle and obsolete DMGs/updater archives in identified
Orbilap release-backup folders. Historical text/security/source evidence,
account backups and signing material were preserved. No project file >=100 MB
remains. Current Cargo compiler caches (6.1 GiB), active node_modules (176 MiB)
and current verified release assets (14 MiB) serve current needs. Exact removed
paths, sizes and hashes: docs/verification/release-1.1.1.json.

Open retention work: release assembly still needs automatic retirement of its
previous output and generated Tauri bundles. This task performed that cleanup
manually; it does not claim script enforcement is complete. Verification and
publisher staging use finally cleanup; local-test staging already cleans itself.
Owner dev check: open tray → Settings → Updates; confirm version 1.1.1, then
exercise reset balance and Display settings. Never launch production for dev QA.


### Diagnose missing production update dot · 2026-11-30

Resolved as configuration: installed production app is 1.1.0 arm64; public
unauthenticated feed offers 1.1.1 for darwin-aarch64. Read only the four named
updater preference keys from the production WebKit LocalStorage database,
without reading account/provider records. Saved checkUpdatesOnLaunch is false,
so App intentionally does not mount the background updater before Settings is
opened and SettingsModal intentionally skips automatic checks. No seen-version
record was present; skipped version is the older 1.0.1, not 1.1.1.

The existing regression for explicit automatic-check opt-out passed (one focused
test; 20 unrelated tests excluded). No runtime/source, installed app or saved
preference was changed. User action: Settings → Updates → enable Check for
updates automatically, or Check updates once. Opening Updates acknowledges an
available release and clears its unread dot; downloading/installing remain
explicit actions. The setting's origin (manual choice or older persisted
default) cannot be established from its saved value.

Diagnosis validation: TypeScript passed; all 540 Vitest tests passed. Dev restart
compiled successfully in 0.51s, fresh debug PID 10001, Vite HTTP 200 on 5174.
Native visual QA not performed; no UI/source changed and the production process
was not launched, stopped or modified by this diagnosis. Housekeeping: no files
>=100 MB; retained current Cargo cache 6.2 GiB, active node_modules 176 MiB and
latest verified release assets 14 MiB. Temporary test log removed after recording.


### Always enable update discovery and remove its switch · 2026-11-30

Implemented at the owner's explicit request. Removed the automatic-check row
from Updates and retired checkUpdatesOnLaunch from validated display preferences.
App always mounts the lazy SettingsModal updater on launch; its launch/daily
effect no longer depends on a user setting. Legacy false values are ignored
and disappear from the validated preferences on the next normal save. Existing
manual checking, skip/seen-version behavior, silent background failures and
explicit download/install steps remain. Updater feed/trust/IPC permissions and
provider/account data are unchanged. Recorded policy in AGENTS.md and updated
DESIGN.md, USAGE_PREFERENCES.md and RELEASING.md; historical notes are preserved.
Applied emil-design-eng; animate decision: no new motion for a removed row.

Regression: tests for legacy false storage initially failed on the original
App/preference loader; after the change, the actual App launch-to-home-dot-to-
Updates flow passes despite legacy false and confirms the switch is absent.
Preference validation confirms the retired field is not resaved. Manual tests
complete the mandatory initial automatic check before exercising manual actions.
Focused suite passed 119 tests. Final TypeScript and full Vitest passed all
540 tests / 49 files. Initial concurrent full run was terminated by dev:restart;
its replacement after the restart completed successfully (20.19s, exit 0).
24 script tests and security:check passed, with no npm vulnerabilities or secret
findings and no supported macOS Rust findings; other-target advisory findings
remain outside the Apple Silicon build tree as documented in release security
evidence. Locked offline Cargo check/test passed (303 unit, 8 integration,
auxiliary subprocess; 10 opt-in tests ignored). No live provider mutations.

Production frontend compiled/typechecked successfully. Comparable prior/current
JS/CSS: 862,050 → 861,545 bytes; gzip 244,330 → 244,153 bytes. Vite replaced
superseded hashed assets in dist. Dev restart passed (native build 0.16s), fresh
PID 21901 remains running, port 5174 responds. Served SettingsModal omits the
removed label; App serves its unread callback. WebKit PID 21963 was connected
before touching SettingsModal.tsx produced HMR at 01:37:17. Browser snapshot
showed the expected missing-IPC fallback, then preview was closed. Native
visual/focus/pointer/reduced-motion checks in both themes remain Review because
the UI tool cannot guarantee attachment to the existing debug PID. Owner check:
open the DEV tray panel → Settings → Updates; no automatic-check switch, checks
run without opening Settings; download/install still require clicks.

No packaged build, version bump, source commit, tag or publication was performed.
The installed/public 1.1.1 remains the previously released binary; this change
is currently local dev source. Inventory: no project-owned file >=100 MB;
current compiler cache 6.2 GiB, active dependencies 176 MiB, latest published
release assets 14 MiB retained for current use. No old bundle/staging copy was
created. Temporary verification logs removed after recording concise evidence.


### Enable dev Limit colors for owner preview · 2026-11-30

Enabled warningColors=true only for the active workspace in the private dev
settings, with dev stopped before an owner-only atomic write. Restarted the
native dev app on 5174. Production preferences and source behavior unchanged.
Red applies to selected limits below 15% remaining; actual quota was not altered.
Configuration-only action; prior source validation remains recorded above.


### Force current account red in dev for owner preview · 2026-11-30

Owner explicitly requested unconditional red only in dev for the current account.
Added ORBILAP_PREVIEW_RED_ACCOUNT, passed by the independent dev supervisor.
Debug-only account_warning override uses existing WARNING_RED; the matching
account ID is supplied privately in the dev process environment, never hardcoded.
Quota, switching and stored account data are unchanged; release builds compile
out the override. Normal dev:restart without the flag ends the preview.
Applied emil-design-eng; no new motion per animate. Source typecheck, 540 Vitest
tests, locked offline cargo check and Rust suite passed (303 unit, 8 integration,
auxiliary subprocess; 10 opt-in ignored). Native dev PID 39069 has the matching
preview flag and port 5174 responds. Native visual color confirmation remains
for owner; no safe PID-attach UI tool is available. No production app launch,
package, version bump or publication. No project file >=100 MB; retained current
compiler cache ~6.2 GiB, active dependencies 176 MiB, latest verified artifacts
14 MiB. Temporary test logs removed after recording; no package copies created.


### Correct red preview to follow the live Codex account · 2026-11-30

Owner reported the menu bar stayed neutral. The initial preview used a saved
workspace menuBarAccountId, but codex_menu_bar_account follows the live profile
active flag rather than that saved selection. Added active:<provider> matching
inside the debug-only override and restarted with active:codex. This matches
only the live Codex account and remains outside release builds. Added a
synthetic regression proving stale saved ID does not match, active Codex does,
and inactive/other-provider accounts do not. Existing explicit-ID mode retained.
The observed production screen has not been inspected; visual acceptance remains
with owner, and the initial stale-ID explanation is based on the selection
contract rather than reading private credential data. No quota or login changed.

Typecheck passed; 540 UI tests passed. Locked offline Cargo check and Rust
suite passed (304 unit tests, 8 integration, auxiliary subprocess; 10 opt-in
ignored). Native dev rebuild 4.40s, fresh PID 44003; its process environment
confirms active:codex, Vite HTTP 200. No frontend source changed in this fix.
No safe native PID-attach UI tool is available; owner should inspect the menu
bar item marked DEV. Production remains unchanged. No files >=100 MB; current
compiler cache ~6.4 GiB retained, no bundle/staging generated. Temporary test
logs removed after recording.


### Prepare owner-approved Orbilap 1.1.2 · 2026-11-30

Owner confirmed the dev red preview, requested restoration to normal and explicitly
approved a fresh GitHub release. Removed the temporary red-preview function,
regression and supervisor environment forwarding entirely. Source is identical
to the normal warning implementation; warningColors remains enabled only in dev
workspace preferences. Selected patch 1.1.2 to deliver always-on updater discovery
and removal of its obsolete switch/legacy opt-out. Signed updater behavior,
explicit download/install, skip and seen-version logic remain. No provider data
changes. English notes and synchronized manifests prepared; 540 UI, 24 script,
8 release tests and locked Rust check/test passed; security gate passed for ARM64.
Previous disclosed native UI/actual-upgrade limits remain and are documented in
docs/releases/1.1.2.security.md; the owner requested publication after those
limitations and the dev-only color inspection in this same chat.
