# Panel design

## Current system

Per-limit menu-bar warnings (18 December 2026): when Limit colors is enabled,
only the specific displayed limit(s) strictly below 15% remaining (> 85% used)
turn warning red (#ff453a). Healthy sibling windows (e.g. 5h beside a low 1w),
unavailable or expired windows, app/provider logos, account initials and the
inter-provider pipe separator remain neutral menu-bar ink. Applies consistently
across Percentages, Reset timeline (text and track) and Progress bars (row
label and bar) in both light and dark menu bars, while keeping macOS template
tinting whenever no displayed limit is in warning state. Applied
emil-design-eng / animate: static per-limit color scoping only, no new motion
or controls.

| Before | After | Why |
| --- | --- | --- |
| One low limit turns every window, icon and separator red | Only the near-limit window turns red; healthy windows and chrome stay neutral | Owner reported healthy 5h session turning red alongside a low 1w limit |

Expired grace cleanup (11 December 2026): at a provider-confirmed unpaid ChatGPT
grace deadline, remove the account card and count immediately, then use the
existing native cleanup loop to remove its saved connection and workspace
references. Persist identity-bound billing and plan evidence so reopening with
an expired session cannot restore an ended card. A regular billing date or an
authentication error alone does not remove an account. A confirmed payment
resolution before cleanup keeps it. Applied emil-design-eng and animate: reuse
the home list and its existing background-removal/focus/reduced-motion behavior;
no new controls, tokens or animation.
For legacy records without saved billing evidence, an explicit owner-confirmed
expiry request may drive the same cleanup. Bind it to the saved subject/account
identity; never infer that authorization from a display name or old billing date.

| Before | After | Why |
| --- | --- | --- |
| Past grace account returns with Reconnect | Past unpaid grace account is removed | Owner requires permanent local cleanup after grace |
| Plan/payment evidence lasts for one process | Private identity-bound evidence survives restart | Failed reads cannot revive ended accounts |

Provider status alignment (5 December 2026): the shared SettingsCard body has
the same 32px minimum height as its icon rail and centers short content vertically.
Multiline limit choices retain their natural height and the icon stays aligned
with the first row. Reuse existing home material, type and spacing in both themes.
Applied emil-design-eng: static alignment only; no interaction or motion change.

| Before | After | Why |
| --- | --- | --- |
| Short status text starts above the icon center | Status text centered in the 32px rail | Align the empty-limit message with its provider logo |

Loaded Antigravity menu-bar configuration (30 November 2026): saved quota access
is independent of an active external login. Settings resolves a live member
first, then a valid workspace activeAccounts.antigravity selection, then the
sole saved workspace member. Do not choose arbitrarily among multiple members.
Hide provider sections without a resolvable loaded account; omit the former
No active account placeholder. Limit reads remain account scoped, and changing
visible limits never activates a login. Native menu-bar runtime still follows
the real active login; configuration does not establish one.
Applied emil-design-eng / animate: reuse SettingsCard, limit controls and existing
skeleton/focus/disabled/reduced-motion behavior; no new motion or tokens.

| Before | After | Why |
| --- | --- | --- |
| Loaded saved Google card, empty active-only settings section | Configure the loaded workspace account without activating it | Quota access does not require a shared active login |
| Provider section with no eligible account | Section omitted | No empty provider blocks |

Always-on update discovery (30 November 2026): remove the automatic-check
switch and its row from Updates. Mount the updater on launch even when older
preferences saved checkUpdatesOnLaunch=false. Ignore the retired preference,
and omit it when saving validated preferences. Keep silent launch/daily checks,
static unread dots, manual checking, version skipping, and explicit download and
install actions. Applied emil-design-eng / animate: no new control or motion;
reuse the existing update card, focus, busy locks and reduced-motion behavior.

| Before | After | Why |
| --- | --- | --- |
| Saved opt-out suppresses launch discovery | Discovery always runs | Owner requested always-on update checks |
| Automatic-check switch below update card | Update card only | Remove the retired choice |

Ready reset inventory and quiet balance action (30 November 2026): reset
balance hover/press remains transparent with no shadow/scale; retain focus ring.
Prefetch account-scoped inventory when quota confirms available resets. Deduplicate
pending/open reads within the current workspace/account-membership/usage-refresh
scope. Pass ready inventory to reset sheets so first paint is actual content,
without reloading on mount/reopen. Early clicks await the same pending read;
failures show existing error toast rather than an empty/loading sheet. Discard
obsolete scope completions and retry failed prefetch; refresh/use invalidates
view cache. Existing prepare/confirm/consume revalidation remains authoritative.
Applied emil-design-eng / animate: remove pointer paint/loading flash; existing
modal motion unchanged.

| Before | After | Why |
| --- | --- | --- |
| Generic button hover fill | Transparent inline action | Owner requested no hover background |
| Inventory fetched on every sheet mount | Prefetched view-scoped inventory | Open with loaded content and no repeated shimmer |


Direct reset balance action (30 November 2026): home Codex reset icon/count is
one transparent text-sized button. Clicking either opens an account-scoped
Banked resets sheet containing the existing reset inventory/review flow,without
rename/removal controls. More options retains ordinary account settings with
its reset section. Preserve count typography/material,tooltip,busy disabled
state,keyboard activation and return focus to balance. Opening never consumes
a reset; existing explicit review/confirmation remains. Applied emil-design-eng
/ animate: reuse shared AppModal motion,static inline action with focus ring.

| Before | After | Why |
| --- | --- | --- |
| Read-only reset icon/count | Direct button to account reset inventory | Owner requested clicking icon or count |


Grace warning color (30 November 2026): Grace period inherits the confirmed
payment-warning time color instead of muted metadata ink. Use existing
home-danger in both themes; preserve regular weight,6px spacing and all status
conditions. Applied emil-design-eng / animate: color only,no motion.

| Before | After | Why |
| --- | --- | --- |
| Muted grace text beside red deadline | Matching warning color | Owner requested consistent payment warning emphasis |


Plus grace-period text (30 November 2026): show plain muted Grace period text
immediately to the right of the subscription deadline/countdown on home cards
only for ChatGPT Plus with confirmed paymentRequired, a future provider-reported
grace deadline and no confirmed ended subscription. Keep6px spacing,existing
11px metadata type and billing warning/time tooltip. Hide the label when the
deadline passes or payment is resolved; unknown dates never infer grace access.
No fixed seven-day duration is assumed. Applied emil-design-eng / animate:
static inline metadata, no new motion or controls.

| Before | After | Why |
| --- | --- | --- |
| Grace deadline shown without its status name | Grace period to the right of time | Owner requested explicit status text |


Native menubar provider separator (30 November 2026): draw a centered pipe
between adjacent distinct provider groups in all three menubar styles, with
10pt extra width per boundary. Never add leading/trailing pipes or split limits
within the same provider. Offset subsequent text, provider marks, progress bars
and reset tracks together. Preserve template tint and fallback plain-text pipes.
Applied emil-design-eng / animate: static native separator, no motion.

| Before | After | Why |
| --- | --- | --- |
| Adjacent provider usage groups | Pipe between different providers | Owner requested clearer menubar separation |


Menubar final-row inset (30 November 2026): remove the bottom12px row padding
from the final direct Menubar setting (Limit colors). Preserve its top12px inset,
help text, switch alignment and the modal's existing bottom inset. This avoids
stacking row padding with the sheet bottom. Provider-card/divider spacing stays
as approved. Applied emil-design-eng / animate: static spacing only.

| Before | After | Why |
| --- | --- | --- |
| Final row bottom padding stacks with sheet inset | Zero bottom padding on final Menubar row | Owner identified excess below Limit colors |


Claude & GPT badge row (30 November 2026): start the Claude & GPT limit group
on a new flex row after any preceding model choices. Keep both period badges
alongside each other when space permits; natural wrapping remains on narrower
panels. A non-interactive, aria-hidden break keeps all choices in one Radix
multi-select group and preserves keyboard order. Antigravity shimmer mirrors
the same two-row composition. Preserve24px faces,32px targets and8px visible gaps.
Applied emil-design-eng / animate: static layout refinement, no added motion.

| Before | After | Why |
| --- | --- | --- |
| Claude & GPT can share the Gemini row | Start Claude & GPT on the next row | Owner requested clearer visual grouping |


Active badge only (30 November 2026): home account action buttons, monograms
and plan badges keep their normal neutral background/ink even for the active
account. Remove active-only styling from these elements. Scope green identity
tokens to the small Active badge alone; retain its dot/label. Keep neutral card
material, circular buttons, focus/hover/disabled/busy behavior and disconnected
warnings. Workspace picker current-card treatment is unchanged. Applied
emil-design-eng / animate: static status scoping, no new motion.

| Before | After | Why |
| --- | --- | --- |
| Active account tints action buttons/identity details green | Ordinary materials; only Active badge green | Owner requested normal button backgrounds |


Neutral active home cards (30 November 2026): active account cards on the home
panel use the same neutral card fill/shadow as inactive cards in both themes.
Remove their green surface and inset green ring; preserve the small Active
label/dot, monogram/plan status treatment, switching semantics and disconnected
warning edge. Workspace picker current-card presentation is unchanged. Applied
emil-design-eng / animate: static material only, no new motion or interactions.

| Before | After | Why |
| --- | --- | --- |
| Green active account card fill/ring | Neutral home card fill/shadow | Owner requested removing green background |
| Active card identity | Existing small Active status retained | Keep active account easy to identify |


Short Gemini badge copy (30 November 2026): omit the generic Gemini model text
from visible limit badges, showing only5h/1w. Keep named variants (Carbon/Argon)
and Claude & GPT distinct; full model/account/period accessible names and saved
keys remain. Shorten the corresponding generic shimmer faces to48px. Existing
wrapping protects narrow trays from horizontal overflow. Applied emil-design-eng
/ animate: copy/placeholder-width only, no motion or interaction changes.

| Before | After | Why |
| --- | --- | --- |
| Gemini5h / Gemini1w | 5h /1w | Owner requested shorter badges to reduce wrapping |


Quiet badge edges and limit shimmer (30 November 2026): selected compact
badges retain app pill rounding/selection sheen but remove the inset ring and
drop shadow. Unselected outline uses the shared border at50% opacity; no hover/
press paint. Preserve48px minimum width,24px face/32px target and8px gaps.
Pending provider limits render shared Skeleton shimmer faces matching badge
geometry: two short placeholders for Codex/Claude, four model-sized placeholders
for Antigravity. Provider mark/card remain; no visible loading copy or spinner.
Accessible status text and aria-busy remain until quota success/failure. Shared
shimmer moves a faint overlay with transform only,1.8s linear; reduced-motion
and keyboard modality keep it static. Applied emil-design-eng / animate:
loading state indication, no additional entry/selection animation.

| Before | After | Why |
| --- | --- | --- |
| Raised badge with inset ring/shadow | Flat sheen with no ring/shadow, quieter off edge | Owner found the border exaggerated |
| Spinner and visible loading sentence | Badge-shaped shimmer with accessible status | Match pending content and reduce noise |


App-native limit badge material (30 November 2026): compact limit badges use
pill rounding matching the app's segmented controls, a 48px minimum face/target
width (was 32px), and 10px horizontal face padding. Preserve 24px visible height,
32px desktop targets and 8px equal visible gaps. Selected faces share the exact
segmented selection sheen, fill, shadow and quiet inset edge through one shared
CSS rule in orbilap.css; unselected faces retain the quiet outline/muted ink.
Pointer hover/press adds no paint or scaling. Provider card list has 16px bottom
padding before the following divider. Applied emil-design-eng / animate: shared
static style/spacing, no new motion; keyboard, focus and reduced motion unchanged.

| Before | After | Why |
| --- | --- | --- |
| Small 6px-corner flat badges | App segmented pill material and rounding | Match the existing app controls |
| 32px minimum width | 48px minimum width | Give short periods a more balanced footprint |
| Last card touches divider | 16px bottom separation | Restore the section rhythm |


Static provider limit cards (30 November 2026): Providers & limits now uses
shared SettingsCard, an always-visible inset group with a 20px icon rail and
wrapping limit badges. Remove disclosure triggers/arrows, provider/account
names and collapsed summaries. Provider names remain accessible group labels;
no-active-account, loading, error and empty states remain understandable.
Each active member's limits load on entering Menubar and persist through
selection/busy rerenders, keyed by workspace/account identity. Preserve 24px
badge faces, 32px desktop targets, 8px visible gaps, selected/unselected styling,
keyboard navigation and first/last limit activation. Shared card uses home inset,
group radius, 12px padding/gap. Applied emil-design-eng / animate: static surface,
no disclosure animation or hover/press background. Earlier accordion notes are
historical and superseded for this surface.

| Before | After | Why |
| --- | --- | --- |
| Accordion header and summary | Always-visible icon and badge card | Owner requested direct access |
| Visible provider title | Provider icon, accessible group label | Remove repeated text while preserving identity |


Unified compact limit badges (30 November 2026): collapsed summary and expanded
choices now render the same shared Badge face and LimitBadgeLabel composition.
Use 24px visible height (down from 36px expanded), 6px corner radius, 11px type,
2px/6px padding and model + short period without a dot separator. Selected
choices match the summary's neutral filled material and text exactly; unselected
choices use a quiet outline/muted ink. Keep 8px visible gaps in both axes and
32px desktop button targets with 4px transparent vertical padding. This compact
variant supersedes the previous 44px target/36px pill for these desktop chips.
Full accessible names, aria-pressed, focus, busy locks, provider selection and
cached disclosure data remain. Applied emil-design-eng / animate: shared static
material/composition, existing reveal motion unchanged; no hover/press background.

| Before | After | Why |
| --- | --- | --- |
| 36px pill choices and different summary badges | Shared 24px Badge face in both states | Owner requested much shorter matching badges |
| Dot-separated summary and different typography/material | One label component and selected material | Consistent presentation across disclosure states |


Denser provider cards (30 November 2026): omit the active account name from
Providers & limits headers. Preserve the missing-active-account explanation,
active account selection and full accessible option names. Reduce visible chip
gaps from 12px to 8px on both axes: 36px faces inside 44px targets with 4px
vertical padding and 8px column gaps. Applied emil-design-eng / animate: static
spacing/copy; retain fixed hover/press material, focus and existing reveal motion.

| Before | After | Why |
| --- | --- | --- |
| Active account subtitle on each card | Provider title and limits only | Owner requested fewer labels |
| 12px visible gaps | 8px visible gaps in both axes | Tighter spacing with 44px targets preserved |


Equal limit-chip gaps (29 November 2026): visible pill faces have a 12px gap
both horizontally and vertically. The group uses a 12px column gap and no
additional row gap; each 32px face has 6px transparent target padding above and
below, retaining the 44px hit area. Applied emil-design-eng / animate: spacing
only; fixed pointer material, focus and reveal motion unchanged.

| Before | After | Why |
| --- | --- | --- |
| 6px horizontal / 12px visible vertical gap | 12px visible gap on both axes | Owner requested equal spacing |


Persistent provider details (29 November 2026): provider disclosures lazy-mount
on first expansion, then keep their data-bearing content mounted while inert
and aria-hidden when collapsed. Reopening in the same Menubar session reuses
loaded limits and in-flight reads. Account/workspace identity still keys the
limits component; leaving the surface releases it. Other disclosures keep the
existing post-collapse unmount behavior. Applied emil-design-eng / animate:
remove loading flicker; preserve the existing 200ms reveal, keyboard/reduced
motion behavior and fixed hover/press material.

| Before | After | Why |
| --- | --- | --- |
| Collapse unmounts quota state and reopening fetches again | Lazy-mount once and retain hidden details | Disclosure should not restart data loading |


Limit chip refinement (29 November 2026): replace stretched two-column choice
blocks with compact content-sized pill faces. Keep 44px button targets with
32px visible faces and transparent vertical target padding; wrap the group with
6px horizontal gaps. Remove the body’s 28px identity indentation so choices
use the card width with equal 12px side insets. Within each chip, use muted
regular model text and semibold tabular short period, without a repeated dot
separator. Unselected faces use only a quiet edge, selected faces retain home
action fill/primary ink. No checkbox/icon, hover/press background or scaling.
Focus wraps the visible face. Preserve model identity, aria-pressed/full names,
busy locks and existing accordion motion. Applied emil-design-eng and animate:
static composition; no new animation or dependencies.

| Before | After | Why |
| --- | --- | --- |
| Large stretched choice cards inside cards | Compact content-sized chip faces | Reduce nested visual weight |
| Equal emphasis and repeated separators | Muted model + stronger short period | Faster scanning |
| Indented body wastes available width | Equal card side insets | More compact wrapping at tray width |

Compact limit periods (29 November 2026): use 5h / 1w / 1mo for visual period
labels in both selectable badges and collapsed summaries. Preserve model names,
full accessible labels/descriptions, stored keys and selection behavior. Applied
emil-design-eng / animate: text-only refinement, no motion change.

| Before | After | Why |
| --- | --- | --- |
| 5-hour / Weekly / Monthly | 5h / 1w / 1mo | Owner requested compact period labels |

Selectable limit badges (29 November 2026): replace expanded limit checkboxes,
model row titles and period column headings with one grid of self-contained
badge cards. Each contains its model and period (Gemini · 5-hour, Claude & GPT ·
Weekly); plain provider windows retain 5-hour / Weekly. Reuse shared Radix
ToggleGroup multiple and new SelectableBadge wrapper in the UI layer. Pressed
state uses home action fill/primary ink, unpressed uses neutral hover material
with a quiet edge. This is selection feedback only: hover/press keep each
state's background fixed, with no paint layers or scaling. Equal grid columns,
44px minimum targets, wrapping labels, full accessible names, aria-pressed,
arrow-key focus and Enter/Space activation. Existing busy locks, provider writes,
summary badges only when collapsed and accordion motion remain. Remove the
superseded matrix CSS. Applied emil-design-eng and animate: no new motion;
reuse the existing reveal. No new dependency or primitive control.

| Before | After | Why |
| --- | --- | --- |
| Model titles, column headings and checkboxes | Self-contained selectable badge cards | Owner requested badge-only choices |
| Separate control mark | Filled selected badge / neutral unselected badge | Clear selection without checkbox chrome |

Reduce repeated limit content (29 November 2026): provider-card summaries/badges
are visible only while collapsed; when expanded, keep their selection description
screen-reader-only and show the editable choices once. Hide redundant No limits
text in the expanded card as well. Summary uses the same reversible reveal
with semantic span wrappers inside the header Button, so header and body sizes
change smoothly in opposite directions. For multiple Antigravity model groups sharing
the same two/three periods, show one header per period and an aligned checkbox
matrix. Keep full account/model/period accessible checkbox names and model row
labels. Unequal/single model sets retain the flexible original labeled choices.
Matrix rows retain 44px hit spacing and responsive model wrapping. Preserve static
card material, keyboard navigation, selection writes and existing reveal motion.
Applied emil-design-eng / animate: simplify visible information, no new motion.

| Before | After | Why |
| --- | --- | --- |
| Badges/status repeat expanded checkbox state | Summary only in collapsed card | Display each choice once |
| Same period labels repeated per model | One set of period column headings | Remove repeated text while retaining model distinctions |

Provider cards and selected-limit badges (29 November 2026): use shared
SettingsDisclosure provider-card variant, home inset surface and group radius,
with 8px between cards instead of dividers. Header contains provider mark/name,
muted active account and neutral wrapping Badge metadata for selected windows
(e.g. 5-hour / Weekly, Carbon · Weekly). Badges are read-only; the entire header
remains the single accessible accordion trigger. Provide a comma-separated
accessible selection description. No limits / Automatic / Unavailable remain
quiet plain-text states. Resolve plan defaults from the same selection function
as checkbox controls once quota is loaded, then retain that quota metadata for
collapsed cards; explicit saved choices always take priority.

Cards retain their surface at rest, hover, press and open; trigger backgrounds,
paint pseudos and press scaling remain suppressed. Preserve single-open local
accordion state, first/last limit activation, up/down arrows, keyboard navigation,
busy locks and existing 200ms reversible reveal. Body inset aligns options under
identity. Applied emil-design-eng / animate: static composition with existing
state-indication motion; no extra animation or dependencies.

| Before | After | Why |
| --- | --- | --- |
| Flat provider rows separated by dividers | Quiet spaced cards in existing inset material | Owner approved card presentation |
| Trailing selected-limit count | Actual selected limits as neutral badges below identity | Understand choices without expansion |
| Implicit defaults stay Automatic | Same defaults as checkboxes once quota is known | Keep badges truthful and synchronized |

Coordinated provider accordion (29 November 2026): the provider list is one
single-open, collapsible accordion using controlled shared SettingsDisclosure.
Open the first enabled provider initially; keep expansion local after that.
Header arrow keys / Home / End move focus between enabled headers, while
Enter/Space toggles expansion. Expanding another service collapses the previous
one without changing selected limits or writing settings. Header metadata retains
account identity; a muted trailing summary shows explicit selected limit count,
No limits, Automatic for unresolved plan defaults, or Unavailable without an
active member. Keep down-closed/up-open arrows and transparent pointer states.
Reversible existing 200ms reveal and immediate keyboard/reduced-motion behavior
remain. Applied emil-design-eng and animate; no dependency or native changes.

| Before | After | Why |
| --- | --- | --- |
| Independent rows can all remain open | Coordinated single-open accordion | Keep long limit lists manageable |
| Closed rows hide selection state | Compact count / selection status beside chevron | Show which providers contribute usage |
| Only individual trigger activation | Arrow/Home/End header focus and Enter/Space toggle | Complete accordion keyboard interaction |

Provider accordion arrows (29 November 2026): point down when collapsed and up
when expanded. Reuse the existing shared chevron and its reversible transition;
keyboard/reduced-motion changes remain immediate. Applied emil-design-eng and
animate: state indication, no new motion system.

| Before | After | Why |
| --- | --- | --- |
| Right when closed / down when open | Down when closed / up when open | Owner requested upward open-state arrow |

Provider limit accordions (29 November 2026): replace each provider enable switch
with the shared SettingsDisclosure provider variant. Expansion is local UI state,
independent of enabled providers and saved limit choices. Initially reveal enabled
providers; opening/closing never writes preferences. Show active account metadata
in the trigger and only load its quota when expanded. Disabled/no-active states
retain membership boundaries and recovery copy. Choosing the first checkbox saves
that window and enables its provider atomically; clearing its last window disables
only that provider. Preserve other providers/windows and legacy plan defaults.
Previously disabled providers show unchecked choices until explicitly selected.

Triggers are transparent at rest, hover, press and open; suppress painted pseudo
layers and press scaling. Use the existing 200ms reversible SettingsReveal grid/
opacity transition and chevron rotation with --ease-out. Immediate inert/aria-hidden
on collapse; retained exit content and fast reversal; keyboard/reduced motion
remain instant. Reuse shared Button, icons, focus, row insets and text tokens.
Applied emil-design-eng and animate: state indication, existing CSS accordion
motion, no new dependency. This supersedes provider switch/reveal rules below.

| Before | After | Why |
| --- | --- | --- |
| Provider switch gates visibility and enablement | Independent accordion plus limit checkboxes | Opening choices should not change displayed usage |
| Switch can be on with no selected limits | First/last checkbox enables/disables provider | Limit selection owns displayed usage |
| Potential shared ghost hover/press layers | Transparent provider trigger in every pointer state | Owner explicitly requested no background feedback |

Always-on reset updates (29 November 2026): remove the Show reset updates row
and its section/help. Home always mounts the single Codex reset notice when
profiles are loaded, ignoring legacy false visibility fields. Live data validity,
source timing, predictions, polling cadence and per-notice dismissal remain.
Usage now shows display direction, then the existing divider, then both
switching sections. Applied emil-design-eng / animate: existing controls and
notice behavior reused; no new motion. Supersedes reset visibility options below.

| Before | After | Why |
| --- | --- | --- |
| Reset visibility switch and saved off state | No switch; reset notice always enabled | Owner requested automatic display |

Menubar provider/footer padding (29 November 2026): all switch and provider
rows share 12px block padding with a 48px minimum. Remove provider-list bottom
padding; its last provider row owns the space before the Limit colors divider.
Keep the 16px top inset for its section heading. This supersedes the prior
provider-list 16px bottom inset and 6px/8px row padding. Applied emil-design-eng /
animate: static correction, shared controls/themes/interaction rules retained.

| Before | After | Why |
| --- | --- | --- |
| Last provider gains 16px extra space below; Limit colors uses 6px padding | Provider/footer rows own equal 12px top/bottom padding | Symmetric space against section dividers |

Usage reset heading (29 November 2026): omit the visible Codex resets title,
leaving the Show reset updates switch and its explanation. Keep a concise
accessible section name and the divider before automatic switching. Applied
emil-design-eng / animate: static copy removal, existing controls and motion.

| Before | After | Why |
| --- | --- | --- |
| Codex resets title above Show reset updates | Switch and help only | Owner requested removal of the redundant title |

Usage section separation (29 November 2026): place one shared settings-divider
between Codex reset updates and the following automatic-switching sections,
with equal 16px block margins. Keep the Codex and Antigravity switching sections
together after the separator. Reuse the theme divider token, existing typography
and controls. Applied emil-design-eng / animate: static grouping, no new motion.

| Before | After | Why |
| --- | --- | --- |
| Reset and automatic-switching cards follow each other | One divider after reset updates | Separate reset information from account switching |

Settings typography (29 November 2026): one shared text hierarchy across
General, Usage, Menubar and Updates, scoped to settings-card in orbilap.css.
Section titles use settings-section-title: 12px / 600 / primary ink. Option
labels, including illustrated choices and enabled checkbox labels, use
13px / 500 / primary ink. Help, account metadata, model labels and update
version/status text use 12px / 400 / muted ink. All use 1.5 line-height and
zero tracking. Checked boxes retain their mark/tint without changing text weight.
Align section titles with their content (zero inline margin). Format-card
horizontal padding is 6px so 13px labels fit at tray width; wrap at word
boundaries. Display format
uses a real h3 with its existing accessible association. Keep the dialog title,
numeric previews, shared buttons and segmented navigation in their existing
roles; retain error colors and disabled opacity. Applied emil-design-eng and
animate: static type correction, no new motion or control geometry.

| Before | After | Why |
| --- | --- | --- |
| General headings 13/600 primary, Usage headings 11/500 muted | All section titles 12/600 primary | Equal semantic roles share emphasis |
| Option labels vary 11–13px and 500–650 weight | All option labels 13/500 primary | Stable reading hierarchy across tabs and selection |
| Descriptions and metadata vary in size/leading | 12/400 muted with 1.5 leading | Consistent secondary text |

Menubar padding correction (29 November 2026): use symmetric 12px block
padding and centered contents for format cards; retain the shared row geometry.
Flat Menubar containers have no additive grid gaps: switch rows sit directly
against dividers, with their own symmetric padding. Preview/format and provider
blocks own their 16px spacing. Settings' scroller uses equal 4px padding to contain the shared
switch's 3px horizontal hit slop and focus rings; horizontal scrolling is disabled
while vertical scrolling remains available. Preserve shared hit targets, themes,
keyboard/pointer and reduced-motion feedback. Applied emil-design-eng / animate:
static spacing and overflow correction; no new motion.

| Before | After | Why |
| --- | --- | --- |
| Format padding 12px top / 10px bottom, unequal list edges | 12px both sides; rows meet their dividers directly | Symmetric item and section spacing |
| Switch hit slop extends past a 2px scroller inset | 4px inset with horizontal scrolling disabled | Keep targets and focus inside the scroll viewport |

Menubar spacing refinement (29 November 2026): the tab is named Menubar.
Remove Show app logo's fallback explanation per owner request. Reuse shared
settings-flow (16px between blocks/dividers) and settings-flow-heading (8px
between a heading and its content) at each nesting level, replacing additive
preview/divider/heading margins. Keep the shared 48px switch rows and existing
provider identity rows, controls, themes and interaction states. Provider limit
bottom inset follows the 8px rhythm. Applied emil-design-eng and animate:
static layout correction; preserve existing reveal motion, no new animation.

| Before | After | Why |
| --- | --- | --- |
| Display tab; explanatory app-logo subtitle | Menubar tab; logo label only | Owner requested these labels |
| Mixed margins and spacing at nested boundaries | Shared 16px section / 8px heading gaps | Consistent spacing without accumulated margins |

Menu bar settings are one continuous flow, separated by shared settings-divider
rules instead of inset groups, section cards or an Appearance disclosure. Keep
usage enablement first, live synthetic preview and format choices, logo/initial
switches, provider limits and warning colors in that order. Provider limits keep
the existing reversible reveal; turning Menu bar usage off hides its dependents.
Display formats use the existing menubar-style visual choice control with the
actual timeline, percentage and bar samples. Omit the circular radio mark;
retain single-choice semantics, accessible names/descriptions, arrow-key and
Space behavior, busy locks and persistent focus. Three equal columns fit tray
width; labels may wrap. Shared visual-choice focus and busy states apply to both
usage direction and format controls. Keyboard/reduced motion are immediate.
Applied local emil-design-eng and animate; no added animation or dependency.
This supersedes the Appearance disclosure and section grouping below.

| Before | After | Why |
| --- | --- | --- |
| Nested inset groups and closed Appearance settings | Continuous settings with dividers | Owner requested one uninterrupted flow |
| Text options with radio dots | Direct timeline, percentage and bar choices | Show the actual menu bar appearance |

Settings copy (owner correction, 29 November 2026): retain short, visible
explanations for switches with non-obvious behavior: reset announcements and
predictions, Codex/Antigravity automatic switching, the 15% color threshold and
app-logo fallback. Keep their accessible description associations. Only omit
redundant disabled-menu-bar/provider instructions. Conditional rotation and
session-reopen guidance stays concise. This supersedes the earlier overly broad
copy reduction. Reuse home controls, spacing, themes and existing focus/pointer/
reduced-motion behavior. Applied emil-design-eng and animate: no new motion.

| Before | After | Why |
| --- | --- | --- |
| Essential switch help hidden or removed | Short visible explanations for non-obvious behavior | Owner requested selective copy reduction |

Owner decision, 29 November 2026: Floating usage is removed from the app.
Display contains Menu bar settings only. The prior Floating specifications below
are historical and superseded. Reuse existing controls and reveal behavior;
no new motion, geometry or theme overrides. Applied emil-design-eng and animate.

| Before | After | Why |
| --- | --- | --- |
| Display contains Floating preview and provider controls | Display contains Menu bar only | Owner removed the complete Floating feature |

Subscription expiry sorting puts ChatGPT Plus accounts with provider-confirmed
payment grace still in effect ahead of regular subscriptions in both directions.
Within each group, honor the selected deadline direction; retain stable ties and
unknown deadlines last. Reuse the home cards, shared sorting controls and existing
AnimatedAccountList behavior. Apply emil-design-eng and animate: no new motion,
keyboard/reduced-motion changes, controls or theme styling.

| Before | After | Why |
| --- | --- | --- |
| Regular billing date can precede a Plus grace account | Current Plus grace group first, then deadline order | Use the extra week before regular subscriptions |

Floating's master switch reveals its preview and Providers & limits together.
When disabled, keep only Show floating usage visible; retain saved provider and
limit choices. Reuse SettingsReveal's reversible 200ms collapse, immediate inert
and aria-hidden state, and instant keyboard/reduced-motion behavior. Applied
emil-design-eng and animate: reuse existing state-indication motion and controls.

| Before | After | Why |
| --- | --- | --- |
| Disabled Floating still shows preview and disabled provider controls | Master switch hides all subordinate content | Owner requested options only while Floating is enabled |

SettingsDisclosure uses the shared Button --button-min-height token at 3rem,
matching 48px settings rows. This prevents the later dialog Button rule from
shrinking Appearance to 36px when closed. Keep the same header height when open.
Applied emil-design-eng / animate: static sizing correction, no new motion.

Display limit model labels and their options share a 1rem column gap in
UsageLimitChoices for both Menu bar and Floating (28 November 2026). Keep
the model column aligned across Gemini and Claude & GPT rows. Applied
emil-design-eng and animate: static spacing adjustment; no new motion.

All visible radio marks share ui-radio-mark and the persistent RadioIndicator:
16px outer circle, 1px outline, 6px accent dot and inset surface gap. RadioOption
cards use the same mark as standalone limit controls; card selection backgrounds
remain. Shared 160ms dot opacity/scale and border transitions are reversible;
keyboard and reduced motion remain immediate. Applied emil-design-eng and animate.
This supersedes the separate RadioOption mark treatment below.

| Before | After | Why |
| --- | --- | --- |
| Cards use a filled 17px mark and 7px reverse dot | Shared 16px outline and 6px accent dot everywhere | Owner requested consistent radio shapes |

Appearance disclosure keeps its existing inset container without an additional
background on pointer hover or press. The shared SettingsDisclosure trigger owns
this treatment in both themes; keyboard focus and reveal behavior remain.
Applied emil-design-eng and animate: static hover paint removal, no new motion.

Display expansion and collapse use shared SettingsReveal. Keep outgoing content
painted for its 200ms collapse, immediately inert and aria-hidden, and cancel
pending removal if reopened. Persistent wrappers transition grid tracks and
opacity using --ease-out in both directions. Appearance uses the shared Button
with aria-expanded/aria-controls plus this reveal, replacing native details whose
content disappeared immediately. Provider limits retain their switch-only action.
RadioGroupItem retains its dot via forceMount, fading/scaling .7 → 1 over 160ms;
the outer border color follows in 160ms. Keyboard modality and reduced motion
suppress movement/transitions. Preserve ring/dot contrast and control geometry.
Applied emil-design-eng and animate: state indication and reversible changes,
CSS transitions, no new dependency. This supersedes the entry-only reveal below.

| Before | After | Why |
| --- | --- | --- |
| Content disappears on close | Retain outgoing content through collapse | Allow exit motion and rapid reversal |
| Native Appearance details toggles instantly | Shared accessible Button and reversible reveal | Match the other Display expansions |
| Radio dot mounts/unmounts abruptly | Persistent dot fades and scales | Smooth checked/unchecked feedback |

Floating orb edge correction (28 November 2026): remove the decorative inset
outline and inherited transparent button border. The SVG now occupies the full
60pt circle without border-induced scaling. Use a 4pt gray rail beneath the 5pt
progress stroke to keep rail antialiasing inside the white/colored arc. Preserve
round caps, provider colors, circular hit area and native drag/open behavior.
Applied emil-design-eng / animate: static paint correction; no new motion.

| Before | After | Why |
| --- | --- | --- |
| Inset rim, 58pt SVG content and same-width rail under progress | Borderless 60pt SVG and inset 4pt rail | Remove extra contour and rail fringe around progress |

Duplicate auth.json imports show a shared success tick and an inline
explanation that the account is already added to Orbilap (or in the import list).
Omit the separate Added line per owner feedback. They do not show Verification failed, danger styling, an error toast or error
recovery help. Keep them outside the new-account selection/commit and skip repeat
verification. Mixed batches can continue with new verified accounts. Applied
emil-design-eng / animate: static state feedback; no new motion or control styles.

| Before | After | Why |
| --- | --- | --- |
| Existing account shown as failed with error toast | Inline existing-account explanation with success tick | An existing account is an informational result |


Omit the static Choose one limit / Select a limit helper lines in Floating and
Menu bar per the owner’s request. Preserve loading, unavailable/no-limit status,
accessible control labels and selection behavior. Applied emil-design-eng; no new
motion under animate’s purpose gate.

Standalone radio controls keep the inset surface inside the selected outer ring;
paint the ring and 6px center dot with the shared accent. The 16px control and 1px
border leave a visible 4px surface-colored gap around the dot. Avoid filling the
entire selected radio: the earlier light fill merged with its dot. Reuse theme
variables, focus, disabled and pointer behavior. Apply emil-design-eng and animate:
static contrast correction, no new motion. RadioOption cards retain their existing
separate mark treatment.

| Before | After | Why |
| --- | --- | --- |
| Selected radio fills its whole circle with accent and a white dot | Accent outline and dot separated by inset material | Owner could not distinguish the dot and surrounding ring |

Floating limits use one shared Radix RadioGroup per provider, with circular
RadioGroupItem controls and arrow-key navigation. Menu bar limits keep checkboxes
for multiple selection. UsageLimitChoices shares model grouping, labels and spacing
through its single variant. Preserve private saved windows, unavailable choices,
cache-only options and existing automatic reveal. Apply emil-design-eng and animate:
reuse shared control states and reveal motion; no additional motion/dependency.

| Before | After | Why |
| --- | --- | --- |
| Floating uses checkboxes despite allowing one limit | One radio group per provider | Owner requested correct single-choice semantics |

Providers & limits heading and its list share display-provider-section in both
Menu bar and Floating. Keep a .25rem internal gap and 1.5rem separation above
the group; reset the heading margin inside that shared layout. This makes the
heading belong visually to its list. Apply emil-design-eng; no new motion under
animate’s purpose gate. Keep shared control geometry and interaction behavior.

| Before | After | Why |
| --- | --- | --- |
| Heading separated from its list and visually attached above | Heading and list grouped with 4px internal gap and 24px top margin | Owner requested clearer section association |

Menu bar preview uses a compact 3.5rem minimum height and .75rem vertical
padding, per the owner’s screenshot feedback (28 November 2026). Keep its
readout, inset material, horizontal padding and group radius. Floating retains
its existing preview height. Apply emil-design-eng; this static spacing change
adds no motion under animate’s frequency/purpose gate.

| Before | After | Why |
| --- | --- | --- |
| Menu bar preview has 6rem minimum height | 3.5rem with .75rem vertical padding | Reduce empty space around the sample |

Display refinement (28 November 2026): show Menu bar and Floating as two titled
sections on the same Display page. The owner rejected navigation nested inside
Settings tabs; remove the location selector and its state. Keep provider switches.
Enabled providers automatically show limit choices directly below their switch in
both Menu bar and Floating. Remove the separate Limits disclosure, summary and
click. Saved choices survive disabling a service. Preserve provider/account
eligibility, busy locks, loading/errors and existing reads/saves. UsageLimitsReveal
composes SettingsReveal with reversible 200ms home-style grid/opacity motion;
keyboard and reduced motion are immediate. No new library.

Both locations use the same quiet display-preview stage in the home inset
material and group radius. Menu bar samples use a restrained 16px readout without
a second pill frame. Floating places its existing synthetic orb above Providers
& limits, separate from its enable switch; the enclosing section supplies the Floating heading.
Keep account identity, master switches, Appearance and Limit colors available.
Reuse existing controls, typography, focus, theme and pointer behavior. Applied
emil-design-eng and animate: Appearance and provider limits share SettingsReveal motion above.
No additional dependencies. This refines the
existing Display language; actual tray visual acceptance remains Review because
native and browser automation are unavailable in this session.

| Before | After | Why |
| --- | --- | --- |
| Limits disclosure requires a second click | Enabled provider reveals limits automatically | Owner requested one action in Menu bar and Floating |
| Large menu-bar sample in an outlined pill | Smaller sample on a quiet shared preview stage | Give the preview a clear, restrained role |
| Floating preview below all options and repeated location heading | Preview above providers, matching Menu bar hierarchy | Make both locations read in the same order |


Settings tabs use `--tab-content-gap: 0.375rem` (6px) below navigation.
Display has no second navigation bar. Keep control geometry and existing pointer,
keyboard and reduced-motion behavior. This static layout adds no motion.

Reset predictions are always included when Show reset updates is enabled, including
legacy false preferences. Include predictions is removed. The owner accepted
and removed the temporary home sample; only live reset data renders. Reuse the
shared circular close Button, focus recovery and snapRemoval (instant keyboard
and reduced motion); no new motion.

| Before | After | Why |
| --- | --- | --- |
| Separate Include predictions checkbox | Predictions included with reset updates | Owner requested automatic predictions |
| Development home sample | Live reset data only | Owner finished reviewing the sample |

Key combination is disabled while Enable shortcut is off. Opening the popup shows
the saved combination immediately; Save shortcut requires a changed combination.
Shared AppModal records opening input modality so typing cannot interrupt a
pointer entrance. Keyboard opening/exit and reduced motion retain instant behavior.

Key combination opens the existing compact AppModal above Settings. Keep the saved
combination in its General row; recording, validation and Cancel / Save shortcut
belong inside the popup, with active guidance below the shared action-row.
Reuse workspace-action-popup, workspace-form, Button and native capture behavior.
Restore focus to the trigger on dismissal; lock dismissal and capture while saving.
Apply emil-design-eng and animate: reuse shared modal motion and reduced-motion
rules; key recording has no added motion.

| Before | After | Why |
| --- | --- | --- |
| Shortcut recording and actions expand inline in General | Recording and actions live in a compact popup | Owner requested the action inside a popup |


Deadlines always use Time remaining, including legacy saved Date & time choices.
General exposes neither Deadline display nor Clock format. Exact timestamps
always use 24-hour time, including legacy saved AM/PM preferences. Reuse the existing section spacing and controls;
no new motion.

Owner removed five static helper lines from General, Updates and Menu bar
preview. Preserve the preview’s accessible sample label and shortcut recording
instructions only while recording; remove dangling description references.
Reuse existing heading/section spacing and controls; no added motion.

| Before | After | Why |
| --- | --- | --- |
| Five static helper lines beneath settings | Settings retain headings and controls without those helper lines | Owner requested less explanatory copy |

Limit colors is one workspace switch in Settings → Display → Menu bar, using
shared setting-row and Switch styling. It also controls Floating warning fills.
Only less than 15% remaining (strictly more than 85% used) turns red. Exactly
15% remaining keeps the normal color. Unknown/expired data stays unfilled/muted;
turning the switch off restores normal colors. Legacy saved thresholds are
retained for compatibility but ignored. No additional motion: apply Emil and
animate's frequency gate, retaining shared focus/pointer/reduced-motion behavior.

| Before | After | Why |
| --- | --- | --- |
| Limit colors disclosure, master and three color-level switches | One Limit colors switch, with fixed red below 15% remaining | Match the owner's single-rule choice |


Settings → Display shows Menu bar followed by Floating in the same scroll area,
with shared heading typography, a quiet divider and section spacing. Both surfaces
stay mounted and directly available. Keep independent selections, open details
and pending saves. There is no location-navigation state or nested tab bar.
Menu bar shows its master switch, full-width sample, Appearance disclosure,
Providers & limits and a single Limit colors switch. Keep provider/account identity and
limit choices directly available when enabled; Appearance starts closed with its
saved format summary. The shared SettingsDisclosure composes DisclosureSummary
and native details/summary: standard setting typography, inset material, chevron,
native keyboard expansion and shared focus token, with no added motion. Use the
existing shared radio and switch controls inside. Do not change provider behavior,
account eligibility, saved limit keys, themes or shared control geometry.

| Before | After | Why |
| --- | --- | --- |
| Nested Menu bar / Floating selector inside Display | Two titled sections in one scroll area | Owner rejected nested tab bars |
| Display formats and three identity switches always expanded | Appearance disclosure beside its saved format, below the persistent sample | Keep secondary choices reachable without filling the first view |
| Warning switch and several thresholds | One Limit colors switch with fixed below-15%-remaining help | Remove extra color modes and decisions |

Owner requested Meng To; no installed design skill named mengto/Meng To was found
in the available skill roots. The similarly named X-writing skill is unrelated.
The requested path was asked for; this implementation follows the existing product
language and mandatory emil-design-eng/animate guidance without claiming Meng To
skill usage. Visual acceptance of the revised layout remains Review.

| Before | After | Why |
| --- | --- | --- |
| Floating and Menu bar use identical checkbox limit controls | Shared layout with radios for Floating and checkboxes for Menu bar | Match selection semantics while retaining consistent identity and spacing |


Menu bar and Floating limit groups keep model names on one line, using shared
content-sized columns so period controls align. Shared Claude/GPT is labeled
Claude & GPT, matching the home quota label; full provider keys and accessible
limit names remain intact. Ungrouped providers span the full row. Retain existing
checkbox/radio focus, pointer, theme and reduced-motion behavior; no new motion.

| Before | After | Why |
| --- | --- | --- |
| Fixed 44px model column breaks Claude and GPT models across lines | Single-line Claude & GPT with shared content-sized column | Keep limit groups readable at tray width |

Display offers Menu bar and Floating as separate locations, with independent provider switches.
Floating provider rows and segments require an active account in the current
workspace; saved defaults do not establish a login. An omitted Antigravity
account list means no workspace accounts: hide its Floating card even when a
local provider login is detected. Keep saved provider selections for later reuse. Turning Show floating usage off
disables provider switches and dims the preview. Preserve saved provider choices
while unavailable, and hide the native orb if no selected provider is active.
Floating uses a single 60-point circle (72-point native frame including padding)
for every selection count. The existing Orbilap app mark sits in the center; no
provider logos, Mini, +count, mode picker or popout. Up to three
equal segments of one SVG progress ring represent selected providers in canonical order:
Codex first clockwise in white, Claude next in coral
#d97757, Antigravity last clockwise in solid brand blue #3186FF. Each service receives 1/N of the circumference, with a 7% circumference gap
between neighboring segments. A single provider keeps the same gap centered at
twelve o’clock, including at 100%, so its start and end remain visible. Radius 24 and stroke 5 use a shared 60×60 viewBox. #444 rails and clear service
gaps show the bounds; there are no endpoint dots. Progress uses round caps, per the owner’s final preference. Center the 20-point
transparent AppGlyph with a static silver highlight gradient and subtle edge
shadow. Its 46×36 source contains centered 34×34 artwork: scale the complete mask
proportionally to preserve the circular shape. Paint the 20-point artwork inside a
24-point mask box with two points of safe inset on each edge, so antialiasing and
the static shadow are not cut off in the Settings preview or native orb.
There is no app-icon tile/background, center number, glow animation or rotation.
The orb is always pure black with white text in normal/hover/pressed/focused
states, independent of application theme. Tracks use fixed dark gray. Antigravity
uses solid #3186FF from its bundled logo. When workspace Near limit colors are enabled,
each current displayed limit turns red (#ff453a) only below 15% remaining,
regardless of remaining/used display direction. At exactly 15% or above, or
with the option off, restore provider colors. Legacy saved levels are ignored. Unknown/expired limits never receive warning fill.

A ring shows one independently selected Floating limit per provider, persisted with
the existing private machine preferences. Until explicitly changed, use the first
selected Menu bar limit for compatibility. Place the shared UsageLimitChoices single-choice radio rows
below each selected provider switch, using shared model grouping and label spacing.
Floating keeps one selected limit per provider: selecting another replaces the previous
choice, and clicking the current choice retains it. Omit the static limit-selection helper text. Both sections reuse UsageProviderChoice
for the provider mark, active account identity, switch, row spacing and separators.
Reuse shared radio pointer, focus, disabled and reduced-motion behavior, with
Radix single-choice keyboard navigation; no new control motion.
Options are a main-window-only projection of the existing native monitor cache;
listen for cache changes instead of requesting new provider probes. Filter stale
workspace/account options. Preserve unavailable saved choices and show an unfilled
reading rather than silently choosing another limit. Keep the existing remaining/used
preference. All selections use the ring fill; the center is reserved for the transparent mark. The accessible description
retains each provider/account/limit/percentage/direction, including missing values.
Unknown/expired readings draw muted continuous tracks without fill; when all are unavailable, show a centered dash.
No progress animation or spinner. The whole circle opens the existing panel;
mouse-down on the rings retains native drag. Native frame never grows for more
providers and recovers within monitor bounds as before. Settings preview reuses
the exact same component, with clearly synthetic values and no account requests.

Apply emil-design-eng and animate's frequency gate: frequent data stays static,
shared Button geometry/focus and home theme materials remain. No extra interaction
or dependencies. Keep the existing multi-provider cache, private position and
read-only secondary IPC boundary; no native expansion or radial state.

| Before | After | Why |
| --- | --- | --- |
| Provider logos and separate numbers in a larger circle | Nested colored progress rings at one compact size | Save screen space while retaining each service's reading |
| Unavailable reading mixed with numeric labels | Dashed unfilled ring and descriptive tooltip | Keep unknown data distinct from actual zero |

Left-clicking the menu-bar icon opens and focuses the existing mounted panel
directly. Right-clicking opens a native menu containing only Quit. Quit uses
the existing application exit path. Native
macOS menu styling, keyboard navigation, dismissal, theme and motion apply.
The normal tray click opens the panel directly; the optional global
shortcut still opens the panel directly. No custom menu CSS or animation is added.

Keyboard shortcut is an opt-in machine preference in Settings → General. Reuse
shared section headings, Switch, secondary Button and the horizontal action-row.
The combination button records physical keys with Command, Control or Option;
Escape cancels capture and Tab moves to the paired Cancel / Save shortcut actions.
Save uses the primary variant, Cancel the neutral secondary variant. Recording
starts only after the native capture guard is ready. The current registered key
is also recordable through its native event without hiding the panel. Show
invalid-input/conflict feedback without replacing the previous saved setting.
Keep the combination editable while disabled, preserve the choice across toggles
and launches, and reset to disabled with Command–Shift–O as the suggested key.

The global shortcut opens the existing mounted tray panel immediately. A second
press hides the focused home panel and restores the application that was active
before shortcut opening. A visible unfocused panel is focused rather than hidden.
Dialogs, file imports and busy flows retain their current state; a shortcut does
not dismiss or discard them. Escape on home uses the same guarded hide path.
Holding a shortcut triggers once until release. These keyboard actions add no
animation. Restore native Tab / Shift+Tab navigation throughout home and dialogs;
this supersedes the earlier global Tab suppression. Existing pointer motion,
theme tokens, circular icon controls and reduced-motion rules remain in force.

| Before | After | Why |
| --- | --- | --- |
| Tray click is the only global panel entry | Optional configurable global shortcut opens the same panel | Reach usage without moving from the keyboard |
| Tab and Shift+Tab are suppressed globally | Native keyboard traversal and existing Radix focus traps operate | Make the shortcut useful for operating the panel as well as viewing it |
| No shortcut setting | Shared toggle, recorder and paired Cancel / Save | Expose enablement, conflict recovery and user-selected keys without a new control system |

Update discovery uses one static 6px signal dot on the home Settings control and
beside the Updates tab label. The dot marks an unseen offered version; its parent
control's accessible name and tooltip include Update available. Opening Settings
retains the current tab and the dot. A committed, visible Updates tab acknowledges
that version and clears both dots, while retaining its version, What's new and
Download actions. Remember seen versions across app launches. A newer release
gets a fresh dot; Skip applies only to that release, and manual checks can reveal
it again. Keep the dot outside label/glyph layout, pointer-inert and static in
both themes. Preserve circular controls, focus, tab navigation and reduced motion.

Automatic update discovery is always enabled (owner decision, 30 November 2026).
Remove its settings switch and ignore the retired saved opt-out. Check on app
launch and once per day while running, using
the existing signed updater feed. Background discovery is silent and never
downloads or installs. Offline checks fail quietly and retain an existing offer.
Download and Install & relaunch always require their separate explicit actions.
The existing update-card/release-notes motion is unchanged. The former combined
Automatic updates check/download behavior is superseded by this check-only flow.

Disconnected home account cards show a one-pixel inset edge in the shared
`--home-warning` tone in both themes. Retain the neutral card surface and
Reconnect needed text/icon. The edge replaces the neutral outline without
changing card size, control states or motion; active green styling applies
only to connected cards.

Disconnected Codex home cards retain the standard card material and show a
1px inset warning outline using --home-warning in both themes. This follows
the active card's inset outline geometry without shifting layout. Keep the
Reconnect needed copy and icon; connected cards lose the warning outline.
This static state treatment adds no motion or control overrides.

Omit the Codex account-switch instruction when connected saved accounts have no
active selection. Keep the existing switch controls and installation/reconnection
guidance. This copy removal adds no motion or changes to shared controls.

Codex home cards show a read-only banked reset balance in the existing secondary
identity row, beside the subscription deadline or fallback email. Use the shared
owner-supplied dashed Refresh icon and a tabular count in the muted metadata style, with a quiet dot
separator only after existing metadata. Keep the icon and count together on the
same row. Show positive reported balances only; hide zero, unknown and
disconnected balances. The shared tooltip and accessible name say how many
banked resets are available. Usage remains in the existing account editor.
Align the balance with the metadata baseline and center the supplied dashed SVG
with the count using the existing inline flex row. Keep the SVG block-level
without a vertical translation; the earlier upward offset was specific to the
superseded library glyph and made the count appear too low.
Reuse theme tokens and tooltip pointer/keyboard/reduced-motion behavior; the
balance itself adds no animation, control or network request.

Additional limits titles show only the chevron and label, without a limit-count
badge on any account card. Keep the shared disclosure, expanded content,
spacing, focus, pointer and reduced-motion behavior; this removal adds no motion.

The shared Additional limits disclosure removes the home metric preview's
12px top margin inside its expanded body. Keep the existing 8px metric inset,
so the disclosure title sits closer to its children than to the preceding
section. Apply this consistently to every home account card in both themes;
retain the existing disclosure animation, focus, pointer and reduced-motion
behavior. This spacing correction adds no new motion or control overrides.

On initial Antigravity loading and refresh, keep the shared account skeleton
until saved accounts finish their plan/usage verification. Re-read the native
account list after a failed verification and omit confirmed-expired accounts
before revealing cards, without an expiry error toast or manual refresh.
Retain cards on transient failures and show their existing usage error state.
Reuse the first quota reading; add no motion, control or theme overrides.

Antigravity uses the same AccountUsagePreview metrics, typography, spacing,
progress bars, reset tooltips and loading skeleton as the other home cards.
Match the provider's shared quota grouping, not its visual skin (owner
clarification, 25 November 2026). Shared Gemini readings appear first, 5-hour
then Weekly, labeled Gemini · 5-hour and Gemini · Weekly. Claude & GPT shared
readings remain in the existing Additional limits disclosure, also five-hour-first.
Preserve reported names on model-specific fallback readings and never infer
shared Gemini capacity from them. Use only measured remaining percentages and
reported reset times. Remove the bespoke circular meters, bordered quota rows
and reset paragraphs. Reuse existing focus, pointer, keyboard, both-theme and
reduced-motion behavior; no new motion or CSS overrides. This supersedes the
older Carbon/Argon featured presentation and the circular-row adaptation.
Menu-bar saved window keys remain unchanged.

Codex reset notices show upcoming announcements and valid predictions only.
Remove scheduled notices at their deadline and never show confirmed reset
history as a replacement banner, including banked credits. Reuse the existing
notice controls and immediate expiry behavior in both themes; add no motion.

Remaining quota uses whole percentages with a minimum of 1% while the measured
remaining capacity is positive. Show 0% only at exhaustion (used >= 100%).
Keep the existing nearest-integer rounding above that minimum. Apply this
consistently to the account cards, Codex usage dialog and menu-bar labels,
including accessible meter values. This numeric correction adds no motion or
changes to shared controls, focus, pointer behavior or theme tokens.

Codex menu-bar defaults select only the reported 5-hour limit for Plus and
only the reported weekly limit for Pro. Unknown plans and other providers keep
the existing reported-window defaults. Explicit workspace or account limit
choices take precedence. Provider logos default on, including with one provider;
explicitly hiding them remains saved. The app logo also stays on by default,
with its existing manual opt-out and empty-usage fallback. Reuse the existing
settings switches and checkbox states; this defaults change adds no motion.

In Settings → Updates, the app name and logo anchor the card. Show the installed
version below the name until an update is offered. Check updates uses the shared
secondary button variant so its fill stays visible while it is busy. Its
keyboard focus ring uses the home focus token. The offered version and shared
secondary What's new button with the List icon occupy a separate row.
Expand or collapse that row with the same 180ms grid-track and opacity motion after checking or
skipping. Keyboard and reduced-motion responses are immediate. Keep Skip and
Download paired in the shared action row. During download, give the stage label
and percent their own line above the shared progress bar. Retarget the fill
linearly over 220ms as bytes arrive. Keep the indeterminate sweep separate from
the fill, with a static track treatment under reduced motion. The explicit
Install & relaunch action appears after the download finishes.
Open release notes in the shared
nested dialog so long notes scroll in its body and the download and skip
controls keep their position. Render feed notes as text, with headings and
bullets, on the opaque shared popover surface for readability above Settings.
Use the shared dialog entrance, exit and circular
Close control. Keyboard and reduced-motion interactions open immediately.
Escape closes the notes and restores focus to What's new.
For local testing, run `VITE_ORBILAP_PREVIEW_UPDATE=1 pnpm run dev:restart`,
then open the DEV tray panel. The Settings dot appears automatically for Preview
9.9.9; open Settings, then Updates to clear it and inspect the offer. Restart
the preview to repeat the unread state. The synthetic offer simulates checking,
download progress, installation and relaunch in the real UI. It makes no
updater requests, writes no updater preferences and never relaunches the app.

The Orbilap app icon lets modern macOS apply its own rounded mask to the
dark tile through the bundled icon catalog. The legacy bundle, panel and
favicon use the corresponding pre-masked artwork. The menu bar uses the
standalone orbit template. These marks are static.

The DMG installer uses a fixed white background with soft orbital arcs in
opposite corners, dark text and a black transfer arrow. Keep native
label areas clear and light so Finder's Orbilap and Applications labels remain
readable in both OS appearances. Inset the macOS requirement by 56px from the
artwork's bottom edge to leave breathing room in Finder. Keep the
editable HTML and rendered PNG in `packaging/dmg/` synchronized. Finder owns
the icon labels, selection, keyboard and drag behavior; do not paint duplicate
labels into the background. This static artwork adds no motion.

Project-owned theme tokens use the `--orbilap-` namespace and the final
appearance layer is `src/orbilap.css`. Keep CSS consumers, JavaScript motion
lookups and preview imports in sync. This naming cleanup preserves all token
values, geometry, focus, pointer feedback and reduced-motion behavior.

Light theme controls use distinct neutral fills: secondary buttons #dadada,
inset fields and circular controls #dedede, hover/press accent #cecece and
edges #c8c8c8. Segmented tabs use a #d2d2d2 track with an opaque white
selection so both remain visible on translucent sheets. Apply these shared
Orbilap tokens across home and dialogs; dark tokens are unchanged. Preserve
disabled opacity, focus, pointer and reduced-motion behavior; add no motion.

The home sort control shares the top row with the leading provider heading.
While a skeleton, retry action, or collapsed provider group leads the list,
give the sort control its own right-aligned row above it. Keep the existing
shared control, focus and motion behavior.

The Add account final review reuses the same individual account cards as
workspace discovery and added-account lists: shared spacing between cards,
leading checkbox and provider mark, name/plan/Active row and wrapping email.
Do not wrap those cards in a second inset list or override their size, material,
badge or logo geometry. Selection uses the shared iris layer; preserve checkbox
focus, busy locks, pointer and reduced-motion feedback. This correction adds no motion.

Home card exits measure their painted position after the confirmation sheet
closes. Ignore sheet/focus scroll during that wait and unrelated scrollers during
the exit. Restore dialog focus without scrolling; deliberate scrolling of the
account viewport still cancels the painted exit. Preserve immediate keyboard and
reduced-motion removal and the existing particle timing in both themes. Keep
loaded Codex cards mounted after removing workspace membership so the surviving
cards can move from their original positions while usage refreshes.

Every workspace card has a shared circular Delete workspace button beside its
selection control. The current card also has Rename. Keep creation alone in the
picker footer. Both management actions
use the existing workspace control colors and shared icon-sm geometry.
Confirm deletion in the shared account-removal dialog pattern: workspace mark,
wrapping name and short consequence, then the action row. Focus Cancel first
and keep Cancel beside Delete workspace in the shared action-row. Lock dismissal and actions during deletion,
keep errors retryable, and return focus to the workspace picker on cancellation. Close the picker before
opening confirmation so the shared dialog keeps its normal modal layer.
Arrow keys reach the delete action on other workspace cards and move between
the confirmation choices, while keeping the app's existing Tab behavior.
Reuse shared dialog/button motion, pointer gating and reduced-motion behavior.
Deleting an inactive workspace leaves the current workspace selected. Deleting
the active workspace opens the first remaining workspace, or returns to setup
if none remain. Neither action switches provider credentials.

Only added-account cards in the workspace creation wizard’s Add step use 2px
vertical padding and a 44px minimum height for compact two-line identities.
Discovery and other added-account surfaces retain their existing spacing. Preserve horizontal spacing, wrapping,
selection targets and shared feedback; this spacing change adds no motion.

Codex cards offer the shared circular Switch action for every connected inactive
account, including a lone workspace account when the live Codex login was skipped
during setup or belongs elsewhere. Only the actual provider login establishes
Active. Keep busy, missing-client and configuration-error locks, reconnect
behavior, keyboard focus and existing pointer/reduced-motion rules; add no motion.

Added-account cards keep their subscription badge immediately beside the name,
including the final workspace review. Discovery and added cards reuse the home
card surface, radius, spacing and identity typography. Emails wrap at tray width.
Keep existing selection, focus, pointer and reduced-motion behavior; add no motion.

Workspace setup clips horizontal overflow at its scroll viewport while retaining
vertical scrolling. The existing 190ms page entrance stays inside that viewport,
so changing steps cannot flash a horizontal scrollbar. Keep the existing instant
keyboard and reduced-motion behavior and the inset for focus outlines.

File import has one persistent primary action. Its label changes from Verify
account(s) to Verifying… and then Continue with the verified account count.
Keep it locked throughout verification, including partial results; never show
a second Continue action while verification is running. Saving uses the same
button. Preserve retry/error recovery, focus and shared spinner/reduced-motion
behavior; the label changes immediately without new motion.

Disabled and busy shared Buttons use muted foreground on the secondary fill
with 72% opacity in both themes, keeping them distinct from enabled actions
while preserving readable variant-independent ink. Ghost
and link variants stay transparent. Reuse this shared state for Save, setup,
imports and account actions, preserving native disabled locks, aria-disabled
behavior, focus, pointer gating and reduced motion. This color correction adds
no motion.

Discovery and file-import subscription badges share the home card's compact
10px/14px neutral pill, with 1px/5px padding and no tier-colored rim. Keep the
badge beside the account name. Center discovery checkboxes/provider marks and
file-import status icons/removal buttons vertically against their full row,
including wrapped identities and verification errors. Keep shared circular
buttons, focus, busy locks, pointer and reduced-motion behavior. This static
alignment change adds no motion.

The Add account invitation keeps its existing decorative illustration even when
accounts were selected in the preceding Load accounts step. Hide it after manual
additions are shown. Position the invitation 24px below the step indicator
instead of centering it vertically. Account discovery and refresh show only the shared spinner
and verification status, without decorative account cards. Preserve existing
focus, pointer and reduced-motion behavior; add no new animation.

Initial workspace setup reserves the shared action-footer inset below Next and
Create workspace. Its home container has no bottom padding, so the footer owns
that spacing. Setup inside a dialog uses the dialog's existing bottom inset.
This static spacing correction adds no motion or control overrides.

Workspace setup and provider setup use the shared `SetupSteps` ordered list.
Show a numbered 32px circle above each short stage label, with a fine connected
track. The current circle has a quiet inset highlight and outer ring; completed
stages use the primary fill and a check. Upcoming labels retain readable muted
ink. Use home semantic tokens in both themes, keep the stepper non-interactive,
and expose the current item with `aria-current="step"`. At tray width all stages
stay in one row; labels may wrap. Pointer step changes move only the track with
the shared 180ms ease-out transition. Keyboard and reduced motion update instantly.


Add account checks local logins in the background, with a screen-reader status.
Show the On this Mac section, refresh control and alternate sign-in label only
when at least one verified account can be added. On error, keep sign-in methods
available and offer the shared Retry button. No new motion is added.

Loading placeholders reuse the loaded account card, quota row and banked
reset layouts at tray width. Use SkeletonText inside the final typography slots,
the existing track classes for bars and the shared Button variants for control
shapes. Placeholders stay decorative and non-interactive. Announce loading
once per region and use the shared opacity pulse, which is static under reduced
motion. Use known account counts when available. The account count and quota
layout can change when the provider returns its data.

Pending sign-in uses short Cancel and Open labels in the shared action
row. Below it, Device limit has a circular information button opening the shared
nested help dialog; Copy link stays visible beside it. Escape closes the help
and returns focus to its information button. Reuse existing dialog and button
motion, keyboard, pointer and reduced-motion behavior.

Labeled action buttons use a leading, action-specific Neat Icon throughout the
app, including retries, verification, sign-in, import, save, create and switching.
Use the same glyph for the same action and 16px glyphs for compact text actions;
retain existing context-specific sizes and busy indicators. Cancel, Cancel sign-in,
Cancel restart, Keep editing and Skip this version stay text-only and neutral.
Provider/account choices retain their existing logos. Reuse shared Button controls,
horizontal action rows and existing focus, busy, pointer and reduced-motion rules.
This consistency change adds no animation.

Expired file imports keep the file name and sign-in status in one text stack,
with Renew beside it using the shared small primary Button. Center Renew and
the circular remove action against the full row; do not reserve a separate
button row or add local control overrides. Long identities and status text wrap
within the remaining space at tray width. Preserve its
accessible file name, busy lock and shared focus/pointer/reduced-motion feedback.
This static spacing and control correction adds no motion.

All icon-only actions are fully circular across home, dialogs, sorting and
notifications: equal width/height with `border-radius: 50%`, including hover and
pressed layers. Use shared Button icon sizes; never use rounded squares. Keep
existing accessible names, focus, busy/disabled and reduced-motion behavior.
This geometry correction adds no motion.

Action/cancel pairs use the shared horizontal `action-row` at tray width. Put
Cancel or Keep editing first and the primary/destructive action second. Match
height, typography and corner radius, wrapping long labels within each button.
Cancellation is neutral; destructive actions retain red. Sign-in recovery help
stays below the action row, with Copy link beside the Device limit info action. Preserve safe
initial focus, busy locks, focus return and existing pointer/reduced-motion
feedback. This layout change adds no motion.

The account editor uses Save for its name-submit action and retains its existing
save icon, busy label and shared button behavior. This copy change adds no motion.

Menu bar uses a persistent full-width pill sample above the shared Appearance
disclosure. Keep the sample's native icon masks, optional provider logo, initials
and usage in one non-wrapping row. Label it Sample usage and reflect the workspace's
used/remaining preference. Appearance contains the existing radio rows for display
format and three matching switches for app logo, provider logos and initials.
Show app logo defaults on. Hiding it removes its reserved space; retain the native
app-mark fallback when no usage renders and explain that fallback below the switch.
Keep the sample available with example initials when no provider is active. Retain
radio descriptions, Up/Down traversal, focus while saving and shared control states.
The disclosure and sample add no motion.

Banked resets use the shared small Button and 16px action icons. Reserve width
for its changing label. Use changes to Confirm with a leading
check and primary treatment. Pointer activation briefly fades and settles the
label. Keyboard and reduced motion switch immediately. Only a separate
activation of Confirm applies the reset. Primary mouse-down preserves button
focus in WebKit so Confirm survives until click. Moving focus away clears confirmation.
Show Applying and Done in the same button, then close the editor and refresh
the account card. Retry keeps the original token if the result is unknown.

The current workspace shares the home active card's green surface, inset edge,
shadow and title style. Rename is a round icon button with an accessible label
and shared tooltip. Keep 12px between the name row and the 32px Cancel and Save
buttons. Disabled Save uses muted ink on a neutral surface in both themes.
Keep the keyboard focus ring and existing reduced motion behavior.

GPT's menu-bar/settings mask is rendered from the original vector at high
resolution, alpha-cropped and downsampled once with high-quality interpolation.
Never enlarge the small display bitmap. The debug-only Claude preview has clearly
named synthetic accounts and never establishes real account or usage state.
This asset correction adds no motion; reuse existing controls and focus rules.

Menu-bar providers use one shared settings group with divider-separated rows.
Use an 18px normalized monochrome provider mark, a name/account text stack and
the shared switch on the right. Limits are unboxed 32px checkbox rows aligned
below the identity. Group Antigravity limits by Carbon, Argon, shared Gemini,
then other models, showing each model once in a narrow shared column next to
its period choices. Center the model label on the first checkbox row so wrapped
choices remain aligned. This spacing change adds no motion.
Full provider window keys remain in accessible names and saved preferences.
Remove repeated visible account/limit headings and explanatory text. Appearance
includes Show provider logos: explicit on/off works for one or multiple providers;
missing preferences default to showing provider logos.
Use the same normalized alpha masks in Settings and native tray rendering.
Reuse checkbox/switch feedback; keyboard and reduced motion remain immediate.

Sheet navigation uses one compact header: an icon-only Back action when needed,
the provider mark (or workspace/add symbol), one active-step title and Close.
Enrollment steps register their title/back action in the enclosing AppModal;
do not add another title, provider caption, instruction paragraph or text Back
row in the body. Profile screens use the same header. Workspace creation moves
Back out of the footer and uses three quiet progress strokes instead of labeled
step circles. Keep meaningful field labels, sign-in status, recovery help and
consequence warnings. Preserve cancellable navigation during background discovery,
block Back during sign-in/import mutations, preserve drafts between wizard steps,
and retain dirty-draft confirmation for profile navigation. Focus the active
heading after navigation, preserving the initial workspace-name input focus.
Reuse Orbilap's neutral material, Neat Icons and existing dialog/hover presence;
keyboard actions and reduced motion stay immediate. No new motion is added.

Account enrollment uses compact provider and sign-in cards with distinct browser,
device, file and folder icons. Keep descriptions to one short line. Empty local
discovery adds no separate section; retain its busy state and retry on errors.
Move the device-limit workaround into a disclosure. Account settings show the
provider mark and identity above the name form. All account/profile removals use
the shared nested confirmation with only provider/account identity, Remove and
Cancel. Omit scope choices and explanatory copy. Workspace removal affects only
the current workspace; standalone profile removal retains its existing behavior.
Use the identity as the accessible description. Focus Cancel on open and restore
the opener on cancellation. Lock actions and dismissal while busy. Reuse Orbilap
controls, popup presence, keyboard and reduced-motion behavior; add no motion.

Menu-bar settings support selecting Codex, Claude and Antigravity together.
Each provider follows only its live member account, with independent visible
limits. Keep provider order Codex, Claude, Antigravity in every style and across
refreshes. When more than one provider renders, place its 14pt monochrome logo
before its initials and limits. Reuse the existing provider artwork; warning
colors apply only to that provider's group, while the Orbilap mark reflects the
highest warning. A single provider retains the compact existing layout.
Selecting no providers hides usage without changing the workspace's master toggle.
Legacy single-provider preferences keep their selection. Use shared provider switches, limit
checkboxes and the home material, preserving focus, keyboard, pointer and reduced
motion behavior at tray width. Static metric updates add no motion.

Antigravity card refresh publishes the same verified usage to the native menu bar
before returning the card response. Keep current menu-bar limits visible while
refreshing the same login; Codex name refresh must not clear another provider.
Account/workspace changes still reject previous in-flight readings. Reuse the
existing labels and metrics; this synchronization adds no controls or motion.

Antigravity menu-bar labels always include their model/family abbreviations:
Ca for Carbon, Ar for Argon and Ge for shared Gemini, in every tray style.
Follow with Codex's compact cadence (5h, 1w, 1mo) when known. Other models retain
their short name without Gemini and its version. Keep full names in settings.
Labels stay distinct during usage outages, including unique periods. This static
text correction adds no motion or controls.
Read Antigravity models left to right as Carbon, Argon, shared Gemini, then other
models; within each model, put 5-hour before weekly and monthly. Text and all
graphical menu-bar styles share this order regardless of selection order.

Menu-bar source selection shows the chosen provider's active workspace account as
read-only text for Codex, Claude and Antigravity. Never offer an account picker or
use a saved default when the provider has no active member account. Antigravity's
visible limit choices come from the same measured limits rendered on the account
card, including Additional limits. Catalog-only models are excluded. For each
enabled provider, show the shared loading ring with a provider-specific status
label while its active account's limits load. Show the limit checkboxes when
that provider's request settles.
Reuse shared checkbox focus, pointer and reduced-motion behavior.

Subscription dates must use the account's existing connection without an extra
sign-in, browser-connection step or Check subscription date action. Show no date
row or unavailable placeholder when the existing connection supplies no verified
date. A next-payment date means renewal, not expiry. Keep this distinction if a
provider supplies billing metadata in the future.

Antigravity shows Carbon and Argon on the card when
available. One model uses the full width. Both use two equal columns, with
Carbon first. Use the shared usage meters and reset tooltips. Additional limits
holds other reported model limits and shared Gemini limits when Carbon or Argon
is available. When neither is available, show the remaining reported limits
directly on the card without an Additional limits disclosure. Omit the catalog
text listing available models.
Reuse the disclosure’s keyboard, pointer and reduced-motion behavior.

Account deadlines default to remaining time, using compact labels such as
“5d 17h left”. Omit zero minutes at whole hours, as in “5h left”. Past
deadlines say “1d 2h past deadline” and retain the shared red
metadata treatment. Remove the standalone Update payment text. Confirmed overdue
payment still uses the provider's grace deadline instead of the later plan date;
its context and last successful check remain in the shared tooltip. Unknown grace
deadlines stay explicitly unavailable. Passing a date never establishes lost access.

General settings shows Deadline display (Time remaining / Date & time) and Clock
format (24-hour / AM/PM) using the existing Orbilap segmented controls. Deadline
display controls both the subscription line and the usage reset tooltip. The
tooltip and the meter's accessible value use the same countdown in Time remaining
mode. Date & time uses the existing local day and clock layout. Reset times that
have passed or are unavailable keep their status messages. Defaults are Time
remaining and 24-hour for new and legacy preferences. Persist both as validated
frontend display preferences and update all cards immediately. Clock format stays
available for exact times such as subscription details, reset notices and
last-refreshed time. Reuse existing
focus, pointer and reduced-motion behavior. Shared segment feedback stays immediate
for keyboard input; ticking deadline text adds no motion or live announcements.

Banked reset actions use the available credit's status, plan support and expiry.
Usage summary counts and consumption percentages do not prevent review or
redemption; the server determines the outcome after explicit confirmation.
Unavailable credits show their reason beneath the card, linked to the action's
accessible description. Reuse shared controls and focus behavior at tray width;
this static correction adds no motion.

Account lists keep saved accounts after their billing date. Only provider-confirmed
ended subscription access or a confirmed unpaid ChatGPT grace deadline permits
automatic hiding or cleanup (owner decision, 11 December 2026). Unknown state,
expired sign-in sessions and temporary usage limits retain the account. Billing
dates remain visible for reference and sorting. This data correction adds no motion;
reuse the home controls, focus, pointer and reduced-motion behavior.

Menu-bar usage displays the 5-hour limit before weekly, then monthly, within each
Antigravity model or across the other providers' limits, regardless of saved
selection order. Text and all metric styles share this order.
This static ordering adds no motion or controls.

On pointer dismissal, Possible reset and successfully removed home account cards
break into a dense cloud of fine particles over 1160ms. A soft CSS gradient and
clip travel left to right. Dust releases in small clouds and swirls upward near
the card as it fades.
Keep particle contrast low in both themes so the
denser cloud fades without a flash. The list holds the old positions until the painted card has dissolved (763ms),
then closes the gap in 150ms using transform keyframes and the shared easing. The last particles fade after the list settles.
For account removal, start after the confirmation sheet closes. The painted exit
is inert, and focus moves to a surviving control. Keyboard input and reduced
motion remove the surface immediately. Background refresh, expiry and failed
removal never trigger the effect.

All red destructive actions, including profile links, imported-file removal and
the home Quit icon, use one painted background with no border or pseudo-element hover layers.
Red background strength rises from 9% (0% for links and home Quit) to 16% on
fine-pointer hover and 22% on press. Text and icons retain full opacity; no scaling
or gray edge. Use a subtle 160ms ease background-color transition. Disabled
controls remain inert; keyboard and reduced-motion feedback stays immediate
through the shared modality rules. Preserve focus behavior and tray-width controls.

### Interface writing

Use sentence case for headings, actions, tooltips and accessible names: Add account,
Banked resets and Menu bar. Preserve brand names (Orbilap, ChatGPT, Claude Code,
OpenCode), acronyms (CLI, API) and literal file/command names (auth.json).
Camel case is for code identifiers, not interface labels. Use account for a login,
workspace for its grouping, sign in for the action and sign-in as a modifier.
Use usage/usage limits in user-facing messages; reserve quota for implementation.
Keep actions specific, use an ellipsis for ongoing work and give errors a recovery
step where known. Explain destructive scope and distinguish removing a saved
login from signing out. Instructions must match current behavior: Codex switching
starts immediately and asks before closing a running thread; do not promise a
30-second grace period. Keep copy compact at tray width and reuse all existing
focus, pointer and reduced-motion behavior. These copy edits add no motion.


Updates omits the inline status area, including “Keep Orbilap up to date.” and
all phase messages. Report manual checking, results, download and installation
status through shared Sonner notifications. Keep download progress, release notes
and explicit download/install actions. Check updates uses Orbilap’s Neat Icons
Search glyph; busy actions retain the shared ring. Preserve tray-width controls,
keyboard focus, pointer and reduced-motion behavior with no new motion.

Updates has no automatic-check switch or associated helper row. Automatic
discovery never downloads or installs; retain explicit download/install actions.

Updates uses the home card action material, foreground and hover feedback for
the labeled Check updates action, with pill corners and a search icon
below the app identity and installed version in a vertical layout. Show the
Orbilap tagline in the identity row using the existing muted copy style. Let it
wrap at tray width. Keep the accessible name Check
for updates. Show checking feedback through Sonner; use the shared ring in
the busy button. Download update and Install & relaunch remain separate explicit
actions with download and refresh icons. Reuse shared focus, pointer and reduced
motion behavior; no new motion. Keep update actions full width at tray widths.

Updates reports check, download and installation errors only through Sonner.
After failure, retain the Check for updates retry action;
do not repeat error text or danger styling in the update card. Existing focus,
pointer and reduced-motion behavior remains unchanged; no new motion.

Provider reset notices use the home card material, radius, shadow and insets.
Keep reset status colors inside the icon and probability pill, with a neutral
circular dismiss control. Preserve forecast timing, dismissal and polling.
This static styling introduces no additional motion.

Home account cards omit the exhausted-limit footer, including its divider,
“Limit reached” label and quick-switch action. Usage meters retain their limit
state and reset details; account switching remains in the card header.

The home header Settings action uses Neat Icons sharp-stroke Settings at 18px with the
shared 1.5 stroke. Keep the existing accessible name, tooltip, hit target,
keyboard focus, pointer and reduced-motion behavior. This static swap adds no motion.

Sonner notifications float 16px below the top edge, centered with at least 16px
side insets and a 440px maximum width. All notification types use the shared neutral popover material and foreground
in light and dark mode. Keep status color confined to the icon: success uses
the green home signal tone, errors the danger tone, warnings amber and information
blue. Avoid tinted backgrounds and status-colored body text. Use the shared 16px Orbilap radius on all
corners. Retain Sonner focus, dismissal, pointer and reduced-motion behavior.

All operational and validation errors use the shared Sonner notifications. Remove
inline error boxes and the duplicate persistent home banner. Keep retry, reconnect,
invalid-input state and account recovery controls in their original surfaces.
File import notifications identify the file; rows retain a short verification
status. Error notifications deduplicate by message and dismiss when their error
state clears. Reuse Sonner’s existing focus, pointer and reduced-motion behavior.

Checkbox selection includes the square and its associated text through native
labels. Enabled unchecked choices use 60% opacity, increasing to 85% on fine-pointer
hover or keyboard focus. Checked and pressed choices use 100% opacity, including
while hovered. Captions use the shared foreground (white in dark mode, dark in
light mode); selected squares retain the shared primary fill and contrasting tick.
Use a subtle 160ms ease opacity transition with immediate keyboard/reduced-motion
feedback. No hover ring, hover color change or press scaling. Disabled choices
remain inert. Preserve descriptions, selection motion and native keyboard focus;
menu-bar previews stay outside the associated label.

Sort direction retains one down-arrow SVG and rotates it 180 degrees for
descending order over the shared 180ms UI duration/ease-in-out curve. CSS
transitions reverse from their current frame on rapid clicks. Keyboard and
reduced-motion changes are immediate; hit targets and sorting remain unchanged.

Checkbox pointer selection uses a shared 280ms ease-out opacity/scale transition
with persistent check layers so rapid reversal stays continuous. Checkbox label
weight changes from 500 to 650 over the same duration; descriptions/badges retain
their weight. Apply to settings, account enrollment and legacy profile choices.
Keyboard input stays immediate; reduced motion removes scale and weight motion.

Usage display choices are compact 92px cards with 12px insets, a sample
percentage, 4px meter and Remaining/Used label plus selection check. Remove
capacity subtitles and the explanation below the cards. Keep radio labels,
keyboard/pointer selection and reduced-motion behavior unchanged.

Home hides its account-list scrollbar while retaining native scrolling, keyboard
focus and existing reduced-motion behavior. Other scrollable surfaces share thin native scrollbars in both axes: a 6px rail
with a rounded 4px painted thumb and transparent track/corner in WebKit, and
standard thin scrollbars elsewhere. Use theme-neutral thumb tokens with stronger
hover/drag colors; hover applies only on fine pointers. Keep the hidden-scrollbar exception scoped to the home account viewport. Retain native scrolling and dragging with no scrollbar animation.

Shared tooltips require 1200ms of pointer dwell on every control, including
neighbours after an open tooltip (no skip-delay window). Leaving before the delay
cancels opening. Pointer/programmatic focus cannot bypass the delay; only keyboard
focus opens immediately. Route email, names and billing-date hovers through the
shared Tooltip instead of native title attributes. Existing exit/presence and
reduced-motion behavior is preserved.

All modal backdrops, including workspace selection and nested confirmations, use
a shared 60% black scrim with a static 7px backdrop blur in both themes. Keep
existing opacity presence, keyboard, reduced-motion and dismissal behavior.
Settings sizes naturally to the active tab content, capped by the available panel
height with 12px top/bottom insets. Do not stretch the body to fill empty space.
Keep overflow available for short windows and long content; no height animation.
Settings uses 12px bottom padding to keep the content close to the sheet edge.

Banked Reset uses the owner's exact refresh.svg across account balances,
sorting, credit confirmation and banked-credit announcements (owner correction,
28 November 2026). BankedResetsIcon preserves its original paths, 24px viewBox,
1.5 stroke, rounded caps/joins and 3 3 dashed arc. Only the fixed near-white
color becomes currentColor for both themes, with sizes supplied by each caller.
This explicit owner-selected asset supersedes the Neat Refresh substitution.
Refresh actions and ordinary scheduled reset markers keep their existing icons.
Preserve existing sizes, currentColor themes, accessible names and behavior;
this glyph replacement adds no motion.

Sort uses a checked circle for Active first, Refresh for Banked resets and a pie
chart for Remaining capacity. Keep calendar, clock and type for expiry, availability
and name. Match the selected icon in the trigger; its chevron is 10px, including
the SVG inside the wrapper, with the existing hit target.

Sort popover option icons and its selected checkmark use a lighter 1.5 stroke
weight. Preserve sizes, hit areas, focus, pointer and reduced-motion behavior;
this static treatment adds no motion.

Home header glyphs use a lighter 1.5 stroke weight. Keep their existing sizes,
button hit areas, focus, pointer feedback and reduced-motion behavior. This
static treatment applies to header actions and the workspace chevron only.

The native menu-bar mark, provider marks and usage metrics use an AppKit
template for neutral and unavailable samples. macOS picks the foreground
to match the menu-bar background, including wallpaper changes. A transparent
gap around progress reset markers keeps them visible in the template.
Enabled Near limit warnings keep their status colors. When rendering warnings,
use charcoal neutral ink on a light menu bar and near-white on a dark menu bar.
The native status item handles pointer and keyboard feedback without added motion.
Local macOS development builds append the native title DEV to the status item
and identify themselves as Orbilap Dev in the tooltip. Keep the title visible
with usage metrics hidden or shown. The OS styles the title for the menu bar
background and treats the image and title as a single click target.

Home accounts keep 20px bottom padding inside the scrolling viewport, so the
last card clears the panel edge when scrolled to the end. Root bottom padding
remains zero. This static spacing applies at all tray widths without new motion.

Shared Orbilap appearance layer: `src/orbilap.css` maps the owner-supplied
portable palette and composed geometry onto Orbilap's shared controls.
Original source provenance remains in Git history before the namespace cleanup. It is the final
appearance layer: neutral light/dark surfaces, system UI font, 23px account
cards, 16px settings groups, 28px translucent sheets,
pill segments and neutral circular dismiss controls. Existing account identities,
status colors, persistence, modality and popup lifecycles are retained. This
supersedes earlier palette, geometry and font choices below. Tab suppression,
context-menu policy and editable text selection remain unchanged.
Active account cards retain Orbilap’s green surface, inset edge, monogram and
Active/plan badges in both themes. Inactive cards retain Orbilap’s neutral
material. Usage sits directly on both card surfaces without a separate fill or
inset. Home account and workspace monograms and icon actions use their previous
circular shape. This static change preserves focus, pointer, and reduced-motion
behavior. Disconnected warnings take precedence.

Disable the WebKit context menu throughout the app, including dialogs and inputs.
App chrome and informational text cannot be selected. Inputs, textareas and
editable content retain native text selection and keyboard editing. Keep the
existing copy buttons, pointer actions, keyboard focus and reduced-motion behavior.
This global interaction policy adds no motion.

Home sizing update: use a 46px workspace monogram with 19px initials and an
18px workspace name in the header. Provider names are 17px (16px below 380px), and marks are 32px (28px below 380px).
Account monograms are 44px with 16px initials. Card actions are 36px circles
with 17px glyphs. Sort uses a 29px pill with 14px icons, tighter insets and a compact menu,
with 12px trigger text, 11px option labels and 10px hints. Center the Sort pill
vertically within the first provider’s shared 35px heading row.
Show the Sort trigger focus outline only for keyboard input.
Card usage percentages use 19px type with a 24px line height.
These dimensions supersede the earlier size values below. Preserve existing
pointer, programmatic focus, Tab suppression and reduced-motion behavior; no
new layout animation.


The workspace reference uses a near-black canvas, circular monograms and
toolbar controls, and large rounded cards with a quiet border. The Add control
is white in dark mode. Active accounts use a muted green card, avatar and
status pill. Light mode uses the same layout with a pale green active card.
Other app surfaces use the shared neutral material and existing shadcn controls.
Use Neat Icons for all interface glyphs. Product marks use original provider assets.

Use 20px top window padding (12px at widths up to 380px) and zero bottom padding on home.
Other root surfaces use 16px top padding. At the 430px tray width, use a 15px horizontal inset, 10px card gaps, 20px provider
gaps, 23px card corners, a 52px workspace monogram, 40px account monograms,
and 44px circular More and Switch buttons. Use 36px toolbar action buttons.
Keep the toolbar fixed and the cards
scrollable. Show the subscription expiry under the account name and retain
the account email for assistive technology and on pointer hover. When no
expiry is known, show the email under the name. At tray width, use 12px for the
Workspace caption, 19px for the workspace name, 20px for provider names with 28px marks, and
15px for account names. Usage columns sit directly on the card with the five-hour
limit before weekly, 11px labels and units, 22px tabular percentages and a quiet reset marker.
Keep the bars neutral and reserve status color for exhausted limits and
pending reset markers.

Where multiple accounts can be activated, place the More button to the left of
the Switch button. Use opposed arrows for Switch and show it only on inactive
accounts. The Active badge identifies the current account. During a switch,
the button shows the shared ring spinner with the readable shared disabled colors
and keeps its usual pointer cursor and keyboard focus.
Reduced motion uses the static ring. Use the same spinner for pending sign-in,
account counts, and other loading states. More opens one account settings dialog
with the name form, Banked Reset when credits are available, and account removal
last. The reset count uses the theme's control fill and text colors. Use a solid
hover fill that eases over 160ms on fine pointers,
immediate keyboard focus and no transitions under reduced motion. Keep cards
still on hover.

Antigravity uses the shared plan badge with short Google plan names.
Show Plus, Pro, or Ultra and preserve any reported trial or Ultra variant.
The badge uses the plan's tier without inferring a price or an Ultra variant.

Additional limits uses a transparent trigger and shares the provider count badge.
Pending provider counts show the shared spinner inside the badge. Pointer activation expands
and fades the content over 200ms with the shared ease-out curve. The grid track
follows the content height and reverses on repeated clicks. Keyboard activation
and reduced motion use an immediate disclosure with visible keyboard focus.
As the content expands, follow its painted height and scroll only as far as
needed to reveal the limits on the same timeline, without a second scroll animation. Keyboard
activation and reduced motion reveal them immediately. Collapsed content is
inert and hidden from assistive technology.

Usage cards put the five-hour window before weekly, including providers reporting
the short `5h` label. Antigravity keeps model families grouped, with session then
weekly inside each family. Re-enrolling a removed Antigravity account saves its
freshly verified Google name instead of reviving the previous saved/test label.
Existing account Edit remains explicit; background refresh does not rename it.
Reuse the same static meters and focus/pointer behavior; no new motion.

Use Google's unmodified full-color Antigravity press icon. No Experimental badge
or explanatory paragraphs under its provider heading or provider-selection label.
Antigravity auto-switch in Usage settings reuses Codex's setting rows,
threshold input and account checkboxes. Keep the reopen guidance below the
controls. Preserve shared focus and motion behavior. Disclosure is immediate.

For Claude and Antigravity, show Switch/quick-switch actions only when more than one
account is visible in the current workspace. Codex offers Switch on each connected
inactive card regardless of the workspace account count. Keep editing/reconnection available
for a lone account. Existing actions retain their shared pointer/focus behavior;
no new motion. Clicking Antigravity directly starts adding an account. If any
saved Antigravity account is enrolled in a workspace, start an empty official
agent profile and open Google with explicit account selection. Only when no
saved account remains enrolled can a detached saved login be recovered directly.
No method picker, account-name input, or
extra Continue button. Google supplies name/email; if no valid login exists,
the same flow opens Google. Cancellation returns to providers; failures expose
one Retry connection action, never the removed methods. Do not run duplicate
local discovery alongside the official login check.

Antigravity Google sign-in delegates to Google's pinned official ACP agent in
an isolated draft profile. Keep the existing browser sign-in/cancel controls.
Before an auth URL is ready, explain agent preparation and that the first
verified download may take a few minutes; never imply that a browser already
opened. After authentication, the agent checks access without sending a prompt.
No new motion or controls; focus, pointer and reduced-motion behavior reuse the
existing enrollment surface. No current-AGY or alternative sign-in choice.

The account picker lists ChatGPT / Codex, Claude and Antigravity. Removing
Gemini leaves the shared picker rows and focus behavior in place. No new motion.

Google AI Pro / Ultra coding enrollment uses Antigravity. On macOS, Antigravity
mode can appear inside the Gemini app. Saved Antigravity cards reuse Codex's 44px Switch action,
spinner, static surfaces and existing pointer/reduced-motion feedback. Disable
all switches and account editing while activation is pending. Keep failures
inline with retry and preserve the previous Active marker on failure. Success
marks the selected shared login Active and explains that running Antigravity/AGY
sessions need reopening. Do not restart or close running work automatically.
No new motion or layout transitions.

The native tray panel opens flush with the bottom edge of the menu-bar tray
rectangle, without an extra vertical gap. Position it before showing, retaining
right-edge alignment and monitor bounds. Opening stays immediate.
Clip the full native window surface to a 24-point corner radius on macOS.

Batch login-file verification updates each row as soon as its result arrives:
show the existing success tick or inline error while remaining files continue.
Place the verified account's plan badge beside its name in a wrapping title row;
keep the email below and hide the filename after successful verification.
Keep import, removal and Continue disabled until the batch finishes. Preserve
successful rows across retries and retain the existing final review behavior.
After verification leaves accounts ready to continue, hide Verify and make
Continue the primary action. Show Verify again for newly added unchecked files;
keep retry available when no account verified successfully.

In manual JSON import, Continue with N accounts is a final confirmation: save
verified accounts together with existing selections and return to home on success,
including workspace creation. Keep the file list and inline error on save failure
for retry without reverification. Disable import controls while saving and reuse
shared button feedback and dialog dismissal; add no new motion. Automatic review
after an entirely successful verification batch keeps its existing flow.

Available-account discovery cards reuse the home card surface and quiet static
edge in both themes. Place plan and source badges beside the account name,
using the home badge treatment and wrapping the title row at narrow widths.
Keep email below the title. Show the discovery source (such as Codex app) as
a neutral badge beside plan, reusing the plan badge dimensions. Discovery and
review show the shared Active badge for a verified current provider login.
Keep the whole card unchanged on pointer hover; selection
alone reveals the existing iris layer, with shared checkbox feedback and
keyboard/reduced-motion behavior. Review rows keep their existing inset list.

ChatGPT sign-in opens the official URL in the default browser normally.
The pending screen uses shared Open sign-in page, Copy link and red destructive
Cancel sign-in actions. Beside Copy link, explain that someone seeing
“Device limit reached” can copy the same pending link into a Private or Incognito
window themselves. Keep the pending account unchanged on browser/clipboard
failure. Retry and copying never start another login attempt. Cancellation
returns to the method picker. Reuse existing button, spinner and dialog feedback
without new animation or layout transitions; no browser-control permissions.

Sorting sits at the trailing edge of the first provider heading. The criterion
and direction share a 35px pill with a short separator. Use a solid hover
fill, an immediate focus ring and a visible open state. The right-aligned
Radix Select uses Neat Icons, one short explanation per choice and a checkmark
on the selected item. Keep the control inside the scroll viewport.

The sorting menu opts into a retained WAAPI lifecycle: 180ms opacity and a 3px/
.98 scale transition using shared entry/exit curves. Capture the current painted
state on interruption; cancel cleanup prevents stale completion. Closed content
is aria-hidden and ignores pointers until exit completes. Keyboard changes are
immediate; reduced motion keeps only a 100ms fade. Other Select uses retain their
existing lifecycle.
Keep the usual 20px spacing between provider groups. Persist its validated choice per workspace in local
view storage. Sort saved cards within their provider group by active first
(default), subscription expiry, banked reset count, available soonest, tightest
remaining capacity or account name. An explicit sort does not pin the active
account. Unknown values remain last in either direction; ties preserve membership
order. Available soonest waits for every exhausted main window; stale, failed or
incomplete limits never establish availability. Background refreshes remain still.
Pointer sort changes use interruptible FLIP/WAAPI translation over 240ms with the
shared ease-in-out token, capturing the currently painted positions before a rapid
reverse. Keyboard and reduced-motion sorting are immediate. No mount animation,
no new library and no credential or membership changes.

The rightmost account control is the Switch button. The icon-only Edit action sits
immediately to its left. Both use fixed 44×44px hit targets. A lone account
still offers Edit. Preserve account-specific accessible names and pending
feedback.

Show a short future billing date prefixed by “Exp.” below the name, changing to
“Expiry date passed ·” at the deadline without implying that access has ended. Keep the full
date, year and local time on the time element. Missing and invalid dates
render nothing. OAuth/token expiry never substitutes for the billing date.

Manual Codex JSON import uses a compact file picker and an inset list of up to
20 files. Append selections and Finder drops, skip identical files, and retain
per-file parsing/verification errors without blocking valid accounts. Each row
has its filename, state and independent remove action; after verification show
name, email and plan. Use the existing opaque graphite/porcelain surfaces and
iris controls, with coral for errors and mint checks for success. The transparent, unboxed
Verify action area fills its 44px-high, full-width action area without top padding.
Verify stays in document flow so no opaque wrapper covers rows. Match macOS
WebKit drag coordinates as logical AppKit points; scale physical coordinates on
other platforms. Finder multi-file drags target the whole import section and show a file count
with a 160ms iris opacity layer (100ms in reduced motion); partial success can continue with
verified accounts only into the shared account review before final Add accounts.
Do not animate file-row layout changes. Keep delete focus on a neighboring row
or the list, reuse shared button feedback and disable spinner motion in reduced
motion. Reconnect and single-account replacement retain their one-file flow.

Deleting an account from its last workspace ends its saved alias. On re-enrollment,
read the live Codex profile name before the token fallback and adopt that name on
commit, including when reusing an orphaned login record. Preserve labels for
accounts still in another workspace and for ordinary reconnects. Refresh never
overrides an explicit user-saved account label.

Manual Refresh reads the current Codex profile display name for automatically
named accounts, updating the saved label and initials. Explicit local account
renames are preserved. Name fetch failures leave the last saved name in place;
periodic usage refresh does not fetch profile metadata. Legacy names are treated
as automatic only when they still match the saved login’s inferred name.

Account cards show the saved account name and email. Provider display-name
metadata must not appear as a second name beneath a renamed account. Local
renames remain the identity used for card headings, initials and action labels.

Account initials use the first letter of the first and last name. For a single
name, show its first two letters (or its only letter), skipping punctuation and
emoji. Keep the same rule in account cards, menu-bar settings preview and the
native menu bar. Workspace and provider marks keep their own identity rules.

Saved Codex accounts with missing credentials or rejected sessions use the
standard home card and monogram. Below the identity, a neutral divider separates
a compact footer with an amber key icon, Reconnect needed, and a short recovery
note. Align the shared small secondary Reconnect button to the right. Keep the
status and note able to wrap at tray width. The button uses the shared focus,
disabled, pointer and reduced-motion states. The warning itself is static.
Suppress Active styling, Switch, usage meters and reset credits until the
account is reconnected. Transient network failures retain their ordinary usage
error. Clear the recovery footer when connected metadata and usage return.

The Reconnect button uses the shared refresh icon. Open the shared Codex
sign-in method chooser directly, with browser,
device-code and auth.json options. Keep the saved account identity visible and
automatically save after verification; reject a different account identity.
After a successful save, dismiss the sheet, show a toast naming the reconnected
account and reveal its refreshed home card. Wait for both dialog exit and quota
placeholders to finish before centering/focusing the card. Use smooth scrolling
for orientation and an instant scroll in reduced motion. Keep failed saves in
the sheet with explicit retry and method-selection actions.
If reconnect verifies a Free plan for the saved account, remove its local
profile and workspace references. Close the sheet, move focus to a remaining
home control and show a shared toast naming the account and the reason.
Plan verification failures keep the sheet open for retry. Reuse the existing
sheet, list and toast transitions.
Reuse enrollment rows, dialog presence and shared pointer/reduced-motion feedback.

At the owner's request, Tab and Shift+Tab do nothing throughout the app,
including dialogs, menus and text fields. Capture their keydown/keyup events at
window level before Radix or React handlers so neither browser navigation nor
control-specific behavior runs. Other keys, pointer interaction and programmatic
focus management remain active. Focus draws no outline or extra border. This
supersedes the earlier Tab-navigation and focus-edge decisions below.

Home navigation uses one fixed header above the scrolling account list, with
workspace selection followed by Refresh, Add Account and Settings. Each action
has a fixed 44px target. Add Account is an iris icon button with its accessible
name and tooltip; the other actions stay quiet. There is no home footer. Keep
workspace names flexible and ellipsized, and separate the toolbar from accounts
with one quiet divider. The list uses the remaining height and ends at the
panel's existing 18px bottom inset. Reuse shared fine-pointer hover, immediate
keyboard feedback and press transitions; reduced motion retains only short
opacity feedback. Do not animate toolbar layout or account content.
Quit Orbilap lives in Settings → General beside Reset to defaults, using the
shared soft coral action and a 44px target. Disable both during preference saves;
report quit failures through the existing toast. With no loaded workspace, retain
the original header Quit action for setup/error recovery.
Settings opens one dialog with four sections:
General, Usage, Menu bar and Updates. General and Updates apply to the app;
Usage and Menu bar retain the active workspace's scope. Name editing lives in the workspace picker. The current card has a visible Rename
button outside the listbox. Editing focuses and selects the existing name in a
bordered field and shows explicit Cancel and Save actions below it. Reuse the
shared buttons and keep each action at least 44px high. Crossfade the name and
input for pointer entry without animating layout. Keyboard and reduced-motion
changes are immediate, with a static saving indicator under reduced motion.
Enter saves a trimmed, nonempty name; unchanged names end editing without a
write. Preserve IME composition. Escape first cancels editing and returns focus
to Edit; the next Escape dismisses the picker, including when its tooltip owns
the top layer. Outside click or Close discards the draft without saving. A failed
save retains the input and an error toast for retry. While saving, reject
duplicate requests and block dismissal, switching and creation. Successful saves
keep the picker open and restore action focus. New workspace waits for picker
dismissal and restores focus to the workspace trigger. The header contains
workspace selection and account/app actions. Keep the current card's selected surface static
on hover/press; only the independent action receives local feedback. Other
options retain shared feedback.

Use the home panel as the visual reference. Its tokens live in `src/home.css`,
with shared dialog and control rules in `src/surfaces.css`. Use Figtree, opaque
graphite surfaces, the matching light palette and one fixed iris accent.
Reserve mint, amber and coral for success, warnings and errors. Workspace,
provider and account names identify their groups. Stored accent fields exist
for data compatibility.

Reuse `AppModal` for dialogs, Radix controls for keyboard and focus management,
and the existing top-edge Sonner toast. Use quiet solid surfaces, short titles,
separate groups and a clear primary action. Keep action targets fixed while
loading or hovering, and match placeholders to the final layout.

Use the shared ease and duration tokens. Fade hover layers on fine pointers
and scale the entire button slightly on pointer press. Keep keyboard focus
immediate, preserve visible focus and drop translation in reduced motion.
Dialogs enter and exit over the shared 250 ms duration, reversing the same
opacity, scale and short vertical offset. Exits use the shared ease-in-out curve
to remain legible during dismissal. Selects use 180 ms in both directions and
tooltips use 200 ms. Use `ModalTarget` when closing clears the selected data so the dialog
can retain its content until the exit ends. `AppModal` derives its stack level
from context so each nested scrim dims its parent sheet. Keep account cards flat with a quiet static inset edge, without whole-card
hover feedback. Preserve the picker’s interruptible dismissal. Preview
each changed surface in dark and light at tray width and verify exit and focus
restoration for dialogs.

Add Account sizes to its content within the tray viewport. Its review groups
verified accounts in one inset list, with provider marks on the left and
selection controls on the right. Show the destination workspace above the list with its initial mark and name as the review heading. Put provider and plan metadata below account identity so the checkbox has its own trailing column. Reuse the settings checkbox layers for this list.
Keep selection count and Clear selection together above a full-width Add accounts action in the fixed
footer. Keep this footer visible with zero selected accounts and disable Add
accounts. Row selection fades a persistent tint over 160ms, responds immediately
to keyboard input and uses a 100ms opacity fade in reduced motion.

Popup close buttons use the shared `popup-close` treatment: muted at rest,
a subtle coral layer and icon on pointer hover/press, and immediate iris keyboard
focus. Creation rows keep their rounded feedback layer separate from dividers.

The workspace picker presents the full list without search and initially focuses
the current workspace. Keep the same scrim token for the picker and dialogs,
including the stronger dimming in the matching light theme.

Destructive buttons on secondary surfaces use the shared softly coral-tinted inset fill, transparent
border and readable coral text (a darker coral in light mode). Fade a pre-painted
10% coral layer on pointer hover/press in 160ms; retain existing pointer press
feedback, immediate iris focus and 100ms reduced-motion fades. Never restore
legacy solid red hover fills. Discard confirmations emphasize Keep editing in
iris; both actions have 44px targets. Preserve safe initial focus and existing
confirmation flows. This follows Emil's hierarchy and feedback principles.

Workspace settings uses the entire appearance preview as its Radix radio target,
without a duplicate circle. Pointer hover fades a contrasting fill and inset edge
over 220ms with ease in both directions; quick reversals continue from the current
opacity. Reduced motion shortens this fade to 100ms. Quiet inset fills define the cards; a tinted selection
layer fades in over 180ms. Checkbox edges are soft inset strokes, with persistent
check/fill layers that reverse over 160ms. Visible-limit labels have no extra
outline. Usage uses two illustrated radio cards for Remaining / Used, showing complementary example values with explicit example copy. Codex resets has one master switch; predictions are included automatically. Keyboard selection and focus
are immediate; reduced motion keeps only short opacity fades.

Shared select menus use a 4px inset and concentric 7px item corners inside the
12px frame. A checkmark identifies selection independently of hover. Pointer
feedback fades one pre-painted layer over 160ms, only on the actual hovered
highlighted item; keyboard targets receive immediate inset iris focus and fill.
Keyboard opening skips menu animation. Open Source triggers use a quiet 35%
layer so the menu owns the interaction. Reduced motion uses 100ms opacity fades.

Menu bar Source separates its full-width provider select from read-only account
metadata. Only the select has an inset fill, a quiet static edge and four complete
12px corners; the group has no fill or divider. Active account sits beneath it
with a muted label and a right-aligned wrapping name. Other providers have a
separate labeled account select. Hover fades a pre-painted layer to 65% over
240ms with CSS ease in both directions: the previous strong ease-out exposed
most of the change immediately. Keep the open fill at the same 65% and press
at 80% to avoid a bright flash followed by dimming. Source controls and chevrons
stay stationary; the menu already signals opening. Pointer entry restores pointer
feedback after keyboard use. Keyboard feedback and focus stay immediate; reduced
motion keeps only a 100ms opacity fade. Account initials uses an illustrated
checkbox card that follows the selected percentage/bar style. Visible limits
stay in duration order regardless of selection. Switches all use the shared
Radix Switch, without an inset outline; switch groups use 16px horizontal and 4px vertical
padding and no outer border. Limit colors uses one shared Switch row with
“Turn red below 15% remaining.” as its accessible description. No disclosure,
threshold controls, colored dots or dependent modes remain. Content panels never draw keyboard focus borders; direct controls
keep an inset focus edge that stays inside scroll containers. The home Add
Account button has a flat fill without a top-edge inset highlight.
Preserve shared focus, pointer and reduced-motion behavior.

Segmented navigation uses 38px items with 7px vertical padding, a 3px frame
inset and 1px border, for a 46px total bar height. Share this compact height
across Settings navigation, Theme and Refresh interval. Keep the 12px labels
centered without changing their size or the selection layer's inset/radius.
Segmented navigation uses one persistent selection layer that travels over 220ms
with the shared ease-out curve on pointer selection. Keep labels and panel
content stationary, retarget interrupted transitions from their current position,
and match the 3px inset and 4px gaps for every option count. Selection, hover
and focus corners use the outer radius minus the 1px border and 3px inset
(8px inside the 12px frame), keeping the nested curves concentric. Keyboard selection
and reduced motion move the indicator immediately; focus remains immediate.

Divided fixed action footers in dialogs match their surrounding 16px inset;
home uses the unified header without an action footer. Setup and Add accounts use the shared action-footer inset,
without extra nested bottom padding. All discovery and review account rows use
the same quiet checkbox layers, persistent check indicator and immediate keyboard
feedback as Workspace Settings.

Light appearance uses an iris-tinted porcelain palette: a pale lilac canvas,
white cards, lavender inset controls and deep iris actions. The active account
has a quiet lavender surface and a solid iris monogram, with its explicit Active
label retained. Selected segments use a white selection layer and iris text.
All light surfaces, including legacy controls, resolve to the home semantic
tokens. Keep account cards flat and static; preserve the graphite dark palette
and existing focus, pointer and reduced-motion rules.

The sections below include historical design decisions.

Orbilap is a macOS tray utility. Apply the Appllama principles to the existing
Tauri/React panel: desktop typography, grouped preferences, keyboard focus and
short sheets. Mobile navigation, safe areas and simulator APIs do not apply.

Floating test mode rebuilds its synthetic quota projection on every native paint.
Main get_state/settings reloads must never replace the preview with empty real
account samples. The override is debug-only and does not write synthetic settings.

Floating arcs use real SVG arc paths with explicit rounded linecaps on both rail
and colored progress, rather than dashed circles. Full circles use two arc commands
to preserve geometry. The single parent Button's accessible description retains
provider/account/limit/percentage/direction for assistive use, without nested focus
targets. Floating has no hover tooltip, center title or transparent tooltip hit
paths, per the owner's latest choice. No native resizing or extra IPC is added.
