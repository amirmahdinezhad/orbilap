import { PROVIDER_MARKS, UsageLimitChoices } from "./UsageDisplayControls";
import { ErrorToast } from "./Toast";
import { Fragment, useEffect, useId, useState } from "react";
import { antigravityAccountQuota, claudeProfileQuota, codexProfileQuota, prettyError, type SetupAccount, type QuotaSet } from "../api";
import { accountWindows, canonicalAccountWindow, codexAccountPreferences } from "../accountPrefs";
import { DEFAULT_CODEX_ACCOUNT_PREFERENCES, type AppSettings, type ClaudeProfile, type CodexProfile, type Workspace, type WorkspaceUsage } from "../types";
import { accountInitials } from "./AccountIdentity";
import { activeProviderAccountId } from "../accountActivity";
import orbilapMark from "../../src-tauri/icons/tray-template.png";
import { SettingsCard } from "./ui/settings-card";
import { Skeleton } from "./ui/skeleton";
import { Switch } from "./ui/switch";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";


function MenuBarSample({ style, remaining }: { style: NonNullable<WorkspaceUsage["menuBarStyle"]>; remaining: boolean }) {
  if (style === "progress") return <span className="menubar-sample-bars" data-remaining={remaining}><i /><i /></span>;
  return <span className={style === "resetTimeline" ? "menubar-sample-timeline" : undefined}>
    <span>{remaining ? 72 : 28}<span className="menubar-sample-unit">%</span></span>
  </span>;
}

type MenuBarProps = {
  workspace: Workspace; app: AppSettings; accounts: CodexProfile[]; claudeAccounts: ClaudeProfile[]; googleAccounts: SetupAccount[];
  busy: boolean; onSave: (patch: Partial<WorkspaceUsage>) => Promise<unknown>;
};
type ProviderGroup = { id: NonNullable<WorkspaceUsage["menuBarProvider"]>; label: string; items: (CodexProfile | ClaudeProfile | SetupAccount)[] };

function MenuBarAppearance({ style, provider, initials, showAppLogo, showLogos, showInitials, remaining, busy, onSave }: {
  style: NonNullable<WorkspaceUsage["menuBarStyle"]>;
  provider: ProviderGroup["id"]; initials: string; showAppLogo: boolean; showLogos: boolean; showInitials: boolean; remaining: boolean;
} & Pick<MenuBarProps, "busy" | "onSave">) {
  const id = useId();
  return <div className="menubar-appearance settings-flow" role="group" aria-label="Menu bar appearance">
      <figure className="display-preview menubar-preview" aria-label="Menu bar preview · Sample usage">
        <div className="menubar-preview-sample" aria-hidden="true">
          {showAppLogo ? <span className="menubar-preview-mark" style={{ maskImage: `url(${orbilapMark})` }} /> : null}
          {showLogos ? <span className="menubar-provider-mark" style={{ maskImage: `url(${PROVIDER_MARKS[provider]})` }} /> : null}
          {showInitials ? <bdi>{initials}</bdi> : null}
          <MenuBarSample style={style} remaining={remaining} />
        </div>
      </figure>
    <div className="settings-flow-heading">
    <h3 className="menubar-format-title settings-section-title" id={`${id}-format`}>Display format</h3>
    <RadioGroup className="menubar-format" orientation="horizontal" aria-labelledby={`${id}-format`} aria-disabled={busy}
      onValueChange={(value) => { if (!busy) void onSave({ menuBarStyle: value as WorkspaceUsage["menuBarStyle"] }); }} value={style}>
      {([
        ["resetTimeline", "Reset timeline", "The line shrinks as reset approaches."],
        ["percentages", "Percentages", remaining ? "Shows the percentage remaining." : "Shows the percentage used."],
        ["progress", "Progress bars", "Bars show usage. Markers show reset timing."],
      ] as const).map(([value, label, description]) => <RadioGroupItem key={value} value={value}
        className="menubar-style" aria-label={label} aria-describedby={`${id}-${value}`} aria-disabled={busy}>
        <span className="menubar-format-sample" aria-hidden="true"><MenuBarSample style={value} remaining={remaining} /></span>
        <span className="menubar-format-label">{label}</span>
        <span className="sr-only" id={`${id}-${value}`}>{description}</span>
      </RadioGroupItem>)}
    </RadioGroup>
    </div>
    <hr className="settings-divider" />
      <div className="menubar-appearance-options">
        <label className="setting-row"><span className="setting-name">Show app logo</span>
          <Switch aria-label="Show app logo" checked={showAppLogo} aria-disabled={busy} onCheckedChange={(showAppLogo) => { if (!busy) void onSave({ showAppLogo }); }} />
        </label>
        <label className="setting-row"><span className="setting-name">Show provider logos</span>
          <Switch checked={showLogos} aria-disabled={busy} onCheckedChange={(showProviderLogos) => { if (!busy) void onSave({ showProviderLogos }); }} />
        </label>
        <label className="setting-row"><span className="setting-name">Show account initials</span>
          <Switch checked={showInitials} aria-disabled={busy} onCheckedChange={(showAccountName) => { if (!busy) void onSave({ showAccountName }); }} />
        </label>
      </div>
  </div>;
}

/** Resolve explicit/legacy choices and plan defaults for visible limit choices. */
function providerSelectedWindows(provider: ProviderGroup["id"], account: ProviderGroup["items"][number], workspace: Workspace, app: AppSettings, quota?: QuotaSet | null): string[] | undefined {
  const explicit = workspace.usage.accountWindows?.[account.id];
  if (explicit !== undefined) return explicit;
  const preferences = provider === "codex" ? codexAccountPreferences(app, account.id) : DEFAULT_CODEX_ACCOUNT_PREFERENCES;
  if (preferences.menuBarWindows.length) return preferences.menuBarWindows;
  if (!workspace.usage.defaultMenuBarLimits) return [];
  if (!quota) return undefined;
  const reported = quota.error ? [] : (quota.windows ?? []).filter(w => provider !== "antigravity" || Number.isFinite(w.percent) && w.percent >= 0).map(w => canonicalAccountWindow(w.window) ?? w.window);
  const plan = provider === "codex" && "plan" in account ? account.plan?.trim().toLowerCase() : null;
  return (plan === "plus" ? ["5-hour"] : plan === "pro" ? ["weekly"] : ["5-hour", "weekly"]).filter(key => reported.includes(key));
}

function ProviderLimits({ group, account, workspace, app, busy, enabledProviders, onSave }: Pick<MenuBarProps, "workspace" | "app" | "busy" | "onSave"> & { group: ProviderGroup; account: ProviderGroup["items"][number]; enabledProviders: readonly ProviderGroup["id"][] }) {
  const provider = group.id;
  const [quota, setQuota] = useState<QuotaSet | null>(null);
  const accountId = account.id;
  useEffect(() => {
    let current = true;
    const read = provider === "codex" ? codexProfileQuota : provider === "claude" ? claudeProfileQuota : (id: string) => antigravityAccountQuota(id, true);
    void read(accountId).catch((e) => ({ provider, error: prettyError(e) } as QuotaSet)).then((quota) => { if (current) { setQuota(quota); } });
    return () => { current = false; };
  }, [provider, accountId]);
  if (!quota) {
    return <div className="menubar-provider-details">
      <div className="menubar-limit-options menubar-limits-skeleton" role="status" aria-busy="true">
        <span className="sr-only">Loading {group.label} limits…</span>
        {(provider === "antigravity" ? [48, 48, 113, 115] : [48, 48]).map((width, index) =>
          <Fragment key={index}>
            {provider === "antigravity" && index === 2 ? <span className="limit-row-break" aria-hidden="true" /> : null}
            <span className="limit-skeleton-target"><Skeleton shimmer className="limit-skeleton-face" style={{ width }} /></span>
          </Fragment>)}
      </div>
    </div>;
  }
  const prefs = provider === "codex" ? codexAccountPreferences(app, accountId) : DEFAULT_CODEX_ACCOUNT_PREFERENCES;
  const reported = (quota.error ? [] : quota.windows ?? [])
    .filter((w) => provider !== "antigravity" || Number.isFinite(w.percent) && w.percent >= 0)
    .map((w) => canonicalAccountWindow(w.window) ?? w.window);
  const saved = providerSelectedWindows(provider, account, workspace, app, quota) ?? [];
  const windows = provider === "codex" ? accountWindows(quota, { ...prefs, menuBarWindows: saved })
    : [...new Set(provider === "antigravity" && !quota.error ? reported : [...saved, ...reported])];
  const selected = enabledProviders.includes(provider) ? saved : [];
  // Keep targets independent of the saved selection order, including during quota outages.
  windows.sort((a, b) => {
    const duration = (label: string) => {
      const value = label.split(" · ").slice(-1)[0].toLowerCase();
      return { "5-hour": 300, weekly: 10080, monthly: 43200 }[value] ?? (/^[1-9]\d*[mhd]$/.test(value) ? Number(value.slice(0, -1)) * ({ m: 1, h: 60, d: 1440 }[value.slice(-1)] ?? 1) : Infinity);
    };
    return duration(a) - duration(b) || a.localeCompare(b);
  });
  return <div className="menubar-provider-details">
    <fieldset className="menubar-limits" aria-label={`${group.label} visible limits`}><legend className="sr-only">Visible limits</legend>
      <UsageLimitChoices provider={provider} windows={windows} selected={selected} disabled={busy}
        accessibleName={`${group.label} menu bar limits`} optionName={label => `Show ${account.name} ${label} limit`}
        onCheckedChange={(kind, enabled) => {
          if (busy) return;
          const windows = enabled ? [...new Set([...selected, kind])] : selected.filter(w => w !== kind);
          void onSave({
            accountWindows: { ...workspace.usage.accountWindows, [account.id]: windows },
            menuBarProviders: (["codex", "claude", "antigravity"] as const).filter(id => id === provider ? windows.length > 0 : enabledProviders.includes(id)),
            displayMode: "active",
          });
        }} />
      <ErrorToast message={quota.error} />
      {!windows.length ? <p className="setting-note" role="status">No limits reported for this account.</p> : null}
    </fieldset>
  </div>;
}

/** Settings can inspect saved Google quota without changing the external login. */
function settingsAccountId(group: ProviderGroup, workspace: Workspace): string | null {
  const active = activeProviderAccountId(group.id, workspace, group.items);
  if (active || group.id !== "antigravity") return active;
  const saved = workspace.usage.activeAccounts?.antigravity;
  return group.items.find(account => account.id === saved)?.id ?? (group.items.length === 1 ? group.items[0].id : null);
}

/** Show only providers with a loaded, eligible account for limit configuration. */
export function WorkspaceMenuBar({ workspace, app, accounts, claudeAccounts, googleAccounts, busy, onSave }: MenuBarProps) {
  const groups: ProviderGroup[] = [
    { id: "codex" as const, label: "Codex", items: accounts.filter((p) => workspace.accountIds.includes(p.id)) },
    { id: "claude" as const, label: "Claude", items: claudeAccounts.filter((p) => workspace.claudeAccountIds == null || workspace.claudeAccountIds.includes(p.id)) },
    { id: "antigravity" as const, label: "Antigravity", items: googleAccounts.filter((p) => workspace.antigravityAccountIds?.includes(p.id)) },
  ].filter((group) => group.items.length > 0 && settingsAccountId(group, workspace) !== null);
  const legacy = groups.find((g) => g.id === workspace.usage.menuBarProvider) ?? groups[0];
  const selected = workspace.usage.menuBarProviders ?? (legacy ? [legacy.id] : []);
  const enabled = groups.filter((g) => selected.includes(g.id));
  const exampleGroup = enabled.find((g) => settingsAccountId(g, workspace));
  const account = exampleGroup?.items.find((p) => p.id === settingsAccountId(exampleGroup, workspace));
  const prefs = exampleGroup?.id === "codex" && account ? codexAccountPreferences(app, account.id) : DEFAULT_CODEX_ACCOUNT_PREFERENCES;
  const showInitials = workspace.usage.showAccountName ?? prefs.showProfileLabel;
  const style = workspace.usage.menuBarStyle ?? "percentages";
  if (!groups.length) return null;
  return <div className="workspace-menu-bar settings-flow" role="group" aria-label="Menu bar limits">
    <MenuBarAppearance style={style} provider={(exampleGroup ?? enabled[0] ?? groups[0]).id}
      initials={account ? accountInitials(account.name) : "AC"} showInitials={showInitials}
      showAppLogo={workspace.usage.showAppLogo ?? true} showLogos={workspace.usage.showProviderLogos ?? true} remaining={workspace.usage.showRemaining}
      busy={busy} onSave={onSave} />
    <hr className="settings-divider" />
    <div className="menubar-provider-list settings-flow-heading">
    <h3 className="settings-subtitle settings-section-title">Providers & limits</h3>
    <div className="menubar-providers" role="group" aria-label="Provider limits">
      {groups.map((group) => {
        const activeId = settingsAccountId(group, workspace);
        const active = group.items.find((p) => p.id === activeId);
        if (!active) return null;
        return <SettingsCard key={group.id} label={`${group.label} limits`}
          icon={<span className="menubar-provider-mark" aria-hidden="true" style={{ maskImage: `url(${PROVIDER_MARKS[group.id]})` }} />}>
          <ProviderLimits key={JSON.stringify([workspace.id, active.id])} group={group} account={active} workspace={workspace} app={app} busy={busy} enabledProviders={selected} onSave={onSave} />
        </SettingsCard>;
      })}
    </div>
    </div>
  </div>;
}
