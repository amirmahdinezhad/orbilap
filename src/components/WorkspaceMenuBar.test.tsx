import { render } from "../test/notifications";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { WorkspaceMenuBar } from "./WorkspaceMenuBar";
import { DEFAULT_APP_SETTINGS, DEFAULT_WORKSPACE_USAGE, type ClaudeProfile, type CodexProfile, type Workspace } from "../types";
import type { QuotaSet, SetupAccount } from "../api";
const api = vi.hoisted(() => ({ codexProfileQuota: vi.fn(), claudeProfileQuota: vi.fn(), antigravityAccountQuota: vi.fn() }));
vi.mock("../api", async (original) => ({ ...await original<typeof import("../api")>(), ...api }));
afterEach(() => { cleanup(); vi.resetAllMocks(); });
const account = (id: string): CodexProfile => ({ id, name: id, email: `${id}@example.com`, plan: null, connected: true, active: false, needsActivation: false, connectionError: null, loginCommand: "" });
const googleAccount = (id: string, active = false): SetupAccount => ({ id, name: id, active, provider: "antigravity", email: `${id}@example.com`, subscription: { id, service: "antigravity" } });
const claudeAccount = (id: string, active = false): ClaudeProfile => ({ id, name: id, active, email: null, configDir: `/tmp/${id}`, createdAt: "", connected: true, subscription: null, loginCommand: "", launchCommand: "", quota: null });

it("shows all provider cards immediately without titles, disclosure controls or saves", async () => {
  const reads = [api.codexProfileQuota, api.claudeProfileQuota, api.antigravityAccountQuota];
  reads.forEach(read => read.mockResolvedValue({ windows: [{ window: "weekly", percent: 20 }] }));
  const workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["codex"], claudeAccountIds: ["claude"], antigravityAccountIds: ["antigravity"], usage: { ...DEFAULT_WORKSPACE_USAGE, menuBarProviders: ["codex"], accountWindows: { codex: ["weekly"] } } };
  const props = {workspace, app: DEFAULT_APP_SETTINGS, accounts: [{...account("codex"), active:true}], claudeAccounts:[claudeAccount("claude",true)], googleAccounts:[googleAccount("antigravity",true)], busy:false, onSave:vi.fn()};
  const view = render(<WorkspaceMenuBar {...props} />);
  await screen.findByRole("button", {name:"Show codex Weekly limit"});
  for (const label of ["Codex", "Claude", "Antigravity"]) {
    const card=screen.getByRole("group", {name:`${label} limits`});
    expect(within(card).getByRole("button", {name:/Weekly limit$/})).toBeVisible();
    expect(within(card).queryByText(label,{exact:true})).not.toBeInTheDocument();
  }
  expect(view.container.querySelector('.settings-disclosure-trigger, [aria-expanded]')).not.toBeInTheDocument();
  view.rerender(<WorkspaceMenuBar {...props} busy />);
  view.rerender(<WorkspaceMenuBar {...props} />);
  reads.forEach(read=>expect(read).toHaveBeenCalledTimes(1));
  expect(props.onSave).not.toHaveBeenCalled();
});

it("shows provider limits without saving and derives activation from selected limits", async () => {
  const user = userEvent.setup();
  api.codexProfileQuota.mockResolvedValue({ provider: "codex", windows: [{ window: "weekly", percent: 20 }] });
  let workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["one"], usage: { ...DEFAULT_WORKSPACE_USAGE, menuBarProviders: [], accountWindows: { one: ["weekly"] } } };
  const save = vi.fn(async patch => {
    workspace = { ...workspace, usage: { ...workspace.usage, ...patch } };
    view.rerender(<WorkspaceMenuBar {...props} workspace={workspace} />);
  });
  const props = { app: DEFAULT_APP_SETTINGS, accounts: [{ ...account("one"), active: true }], claudeAccounts: [], googleAccounts: [], busy: false, onSave: save };
  const view = render(<WorkspaceMenuBar {...props} workspace={workspace} />);
  const weekly = await screen.findByRole("button", { name: "Show one Weekly limit" });
  expect(weekly).toBeVisible();
  expect(weekly).toHaveAttribute("aria-pressed", "false");
  expect(save).not.toHaveBeenCalled();
  await user.click(weekly);
  expect(weekly).toHaveAttribute("aria-pressed", "true");
  expect(workspace.usage.menuBarProviders).toEqual(["codex"]);
  expect(screen.getByRole("group", {name:"Codex limits"})).toBeInTheDocument();
  expect(view.container.querySelector(".ui-settings-card")).toBeInTheDocument();
  view.rerender(<WorkspaceMenuBar {...props} workspace={workspace} busy />);
  expect(weekly).toBeDisabled();
  expect(weekly).toBeVisible();
  view.rerender(<WorkspaceMenuBar {...props} workspace={workspace} />);
  expect(screen.getByRole("button", { name: "Show one Weekly limit" })).toBeVisible();
  expect(workspace.usage.accountWindows?.one).toEqual(["weekly"]);
  expect(save).toHaveBeenCalledTimes(1);
  expect(api.codexProfileQuota).toHaveBeenCalledExactlyOnceWith("one");
});

it.each(["claude", "antigravity"] as const)("shows only the live %s account without an account picker", async (provider) => {
  const read = provider === "claude" ? api.claudeProfileQuota : api.antigravityAccountQuota;
  read.mockImplementation(async (id) => ({ provider, windows: [{ window: id === "two" ? "weekly" : "monthly", percent: 20 }] }));
  const workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: [], claudeAccountIds: ["one", "two"], antigravityAccountIds: ["one", "two"], usage: { ...DEFAULT_WORKSPACE_USAGE, menuBarProvider: provider, menuBarAccountId: "one", activeAccounts: { [provider]: "one" } } };
  const props = { workspace, app: DEFAULT_APP_SETTINGS, accounts: [], busy: false, onSave: vi.fn() };
  const members = (active: string) => provider === "claude" ? { claudeAccounts: [claudeAccount("one", active === "one"), claudeAccount("two", active === "two"), claudeAccount("outsider", active === "outsider")], googleAccounts: [] }
    : { claudeAccounts: [], googleAccounts: [googleAccount("one", active === "one"), googleAccount("two", active === "two"), googleAccount("outsider", active === "outsider")] };
  const view = render(<WorkspaceMenuBar {...props} {...members("two")} />);
  expect(await screen.findByRole("button", { name: "Show two Weekly limit" })).toBeInTheDocument();
  expect(view.container.querySelector(".menubar-source-account")).not.toBeInTheDocument();
  expect(screen.queryByRole("combobox", { name: "Menu bar account" })).not.toBeInTheDocument();
  expect(read.mock.calls.map(([id]) => id)).not.toContain("one");
  view.rerender(<WorkspaceMenuBar {...props} {...members("one")} />);
  expect(await screen.findByRole("button", { name: "Show one Monthly limit" })).toBeInTheDocument();
  view.rerender(<WorkspaceMenuBar {...props} {...members("outsider")} />);
  if (provider === "antigravity") {
    expect(await screen.findByRole("button", { name: "Show one Monthly limit" })).toBeInTheDocument();
  } else {
    expect(screen.queryByRole("group", { name: "Claude limits" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: / limit$/ })).not.toBeInTheDocument();
  }
  expect(read.mock.calls.map(([id]) => id)).not.toContain("outsider");
});

it("selects Carbon and Argon limits independently for the active Antigravity account", async () => {
  const user = userEvent.setup();
  api.antigravityAccountQuota.mockResolvedValue({ provider: "antigravity", models: ["Gemini 4 Carbon", "Gemini 4 Argon", "Gemini 4 Hydrogen"], windows: [
    { window: "Gemini 4 Argon · Weekly", percent: 60 },
    { window: "Gemini 4 Argon · 5-hour", percent: 50 },
    { window: "Gemini 4 Carbon · Weekly", percent: 40 },
    { window: "Gemini 4 Carbon · 5-hour", percent: 20 },
    { window: "Gemini · Weekly", percent: 10 },
    { window: "Gemini · 5-hour", percent: 15 },
    { window: "Unmeasured", percent: -1 },
  ] });
  let workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: [], antigravityAccountIds: ["google"], usage: { ...DEFAULT_WORKSPACE_USAGE, menuBarProvider: "antigravity", accountWindows: { google: [] } } };
  const save = vi.fn(async (patch) => { workspace = { ...workspace, usage: { ...workspace.usage, ...patch } }; view.rerender(<WorkspaceMenuBar {...props} workspace={workspace} />); });
  const props = { app: DEFAULT_APP_SETTINGS, accounts: [], claudeAccounts: [], googleAccounts: [googleAccount("google", true)], busy: false, onSave: save };
  const view = render(<WorkspaceMenuBar {...props} workspace={workspace} />);
  const carbon = await screen.findByRole("button", { name: "Show google Gemini 4 Carbon · 5-hour limit" });
  const argon = screen.getByRole("button", { name: "Show google Gemini 4 Argon · Weekly limit" });
  expect(api.antigravityAccountQuota).toHaveBeenCalledExactlyOnceWith("google", true);
  expect(screen.getByRole("button", { name: "Show google Gemini · Weekly limit" })).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /Hydrogen|Unmeasured/ })).not.toBeInTheDocument();
  expect(screen.getAllByRole("button", { name: / limit$/ })[0]).toBe(carbon);
  await user.click(carbon);
  argon.focus();
  await user.keyboard(" ");
  expect(argon).toHaveFocus();
  expect(carbon).toHaveAttribute("aria-pressed", "true");
  expect(argon).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("button", { name: "Show google Gemini 4 Carbon · Weekly limit" })).toHaveAttribute("aria-pressed", "false");
  expect(save).toHaveBeenLastCalledWith({ accountWindows: { google: ["Gemini 4 Carbon · 5-hour", "Gemini 4 Argon · Weekly"] }, menuBarProviders: ["antigravity"], displayMode: "active" });
});

it.each([
  { label: "Codex", provider: "codex", read: api.codexProfileQuota },
  { label: "Claude", provider: "claude", read: api.claudeProfileQuota },
  { label: "Antigravity", provider: "antigravity", read: api.antigravityAccountQuota },
] as const)("shows loading for $label before offering saved limits and clears it on failure", async ({ label, provider, read }) => {
  api.codexProfileQuota.mockResolvedValue({ windows: [] });
  api.claudeProfileQuota.mockResolvedValue({ windows: [] });
  api.antigravityAccountQuota.mockResolvedValue({ windows: [] });
  let rejectQuota!: (error: Error) => void;
  read.mockReturnValue(new Promise<QuotaSet>((_, reject) => { rejectQuota = reject; }));
  const workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["codex"], claudeAccountIds: ["claude"], antigravityAccountIds: ["antigravity"], usage: { ...DEFAULT_WORKSPACE_USAGE, menuBarProviders: [provider], accountWindows: { [provider]: ["weekly"] } } };
  render(<WorkspaceMenuBar workspace={workspace} app={DEFAULT_APP_SETTINGS} accounts={[{ ...account("codex"), active: true }]} claudeAccounts={[claudeAccount("claude", true)]} googleAccounts={[googleAccount("antigravity", true)]} busy={false} onSave={vi.fn()} />);
  const loading = `Loading ${label} limits…`;
  const pending = within(screen.getByRole("group", { name: `${label} limits` })).getByRole("status");
  expect(pending).toHaveTextContent(loading);
  expect(pending).toHaveAttribute("aria-busy", "true");
  expect(pending.querySelectorAll('.ui-skeleton-shimmer')).toHaveLength(provider === "antigravity" ? 4 : 2);
  expect(pending.querySelector('.sr-only')).toHaveTextContent(loading);
  expect(pending.querySelector('.loading-ring')).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: / limit$/ })).not.toBeInTheDocument();
  rejectQuota(new Error("Usage request failed"));
  expect(await screen.findByText("Usage request failed")).toBeVisible();
  expect(screen.queryByText(loading)).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: `Show ${provider} Weekly limit` })).toHaveAttribute("aria-pressed", "true");
});

it("adds a provider without replacing the existing selection and follows both live accounts", async () => {
  const user = userEvent.setup();
  api.codexProfileQuota.mockResolvedValue({ provider: "codex", windows: [{ window: "weekly", percent: 20 }] });
  api.antigravityAccountQuota.mockResolvedValue({ provider: "antigravity", windows: [{ window: "Gemini 4 Carbon · 5-hour", percent: 30 }] });
  let workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["codex"], antigravityAccountIds: ["one", "two"], usage: { ...DEFAULT_WORKSPACE_USAGE, menuBarProvider: "codex", activeAccounts: { antigravity: "one" }, accountWindows: { codex: ["weekly"], two: ["Gemini 4 Carbon · 5-hour"] } } };
  const save = vi.fn(async (patch) => { workspace = { ...workspace, usage: { ...workspace.usage, ...patch } }; view.rerender(<WorkspaceMenuBar {...props} workspace={workspace} />); });
  const props = { app: DEFAULT_APP_SETTINGS, accounts: [{ ...account("codex"), active: true }], claudeAccounts: [], googleAccounts: [googleAccount("one"), googleAccount("two", true)], busy: false, onSave: save };
  const view = render(<WorkspaceMenuBar {...props} workspace={workspace} />);
  expect(await screen.findByRole("button", { name: "Show codex Weekly limit" })).toHaveAttribute("aria-pressed", "true");
  expect(save).not.toHaveBeenCalled();
  const limit = await screen.findByRole("button", { name: "Show two Gemini 4 Carbon · 5-hour limit" });
  expect(limit).toHaveAttribute("aria-pressed", "false");
  await user.click(limit);
  expect(save).toHaveBeenLastCalledWith({ menuBarProviders: ["codex", "antigravity"], displayMode: "active", accountWindows: { codex: ["weekly"], two: ["Gemini 4 Carbon · 5-hour"] } });
  expect(view.container.querySelector(".menubar-source-account")).not.toBeInTheDocument();
  expect(api.antigravityAccountQuota).not.toHaveBeenCalledWith("one", true);
  await user.click(await screen.findByRole("button", { name: "Show codex Weekly limit" }));
  expect(save).toHaveBeenLastCalledWith({ accountWindows: { codex: [], two: ["Gemini 4 Carbon · 5-hour"] }, menuBarProviders: ["antigravity"], displayMode: "active" });
  await user.click(await screen.findByRole("button", { name: "Show two Gemini 4 Carbon · 5-hour limit" }));
  expect(save).toHaveBeenLastCalledWith({ menuBarProviders: [], displayMode: "active", accountWindows: { codex: [], two: [] } });
  expect(workspace.usage.menuBarProviders).toEqual([]);
  expect(save).toHaveBeenCalledTimes(3);
});
it("offers only member providers and reads the active member account", async () => {
  const save = vi.fn();
  const workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["one", "two"], claudeAccountIds: [], antigravityAccountIds: [], usage: { ...DEFAULT_WORKSPACE_USAGE, menuBarAccountId: "one" } };
  api.codexProfileQuota.mockImplementation(async (id) => ({ provider: "codex", windows: [{ window: id === "one" ? "weekly" : "monthly", percent: 20 }] }));
  const props = { app: DEFAULT_APP_SETTINGS, accounts: [{ ...account("one"), active: true }, account("two"), account("outsider")], claudeAccounts: [], googleAccounts: [], busy: false, onSave: save };
  render(<WorkspaceMenuBar {...props} workspace={workspace} />);
  expect(await screen.findByRole("button", { name: "Show one Weekly limit" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.queryByRole("button", { name: "Show one 5-hour limit" })).not.toBeInTheDocument();
  expect(api.codexProfileQuota).toHaveBeenCalledExactlyOnceWith("one");
  expect(screen.queryByRole("group", { name: "Claude limits" })).not.toBeInTheDocument();
  expect(screen.queryByRole("combobox", { name: "Menu bar account" })).not.toBeInTheDocument();
  expect(api.codexProfileQuota).not.toHaveBeenCalledWith("two");
  expect(api.codexProfileQuota).not.toHaveBeenCalledWith("outsider");
});

it("starts with Reset timeline first and saves the progress style without changing account or windows", async () => {
  const user = userEvent.setup(); const save = vi.fn();
  api.codexProfileQuota.mockResolvedValue({ provider: "codex", windows: [{ window: "5-hour", percent: 30 }, { window: "weekly", percent: 60 }] });
  const workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["one"], claudeAccountIds: [], usage: { ...DEFAULT_WORKSPACE_USAGE, accountWindows: {} } };
  const props = { app: DEFAULT_APP_SETTINGS, accounts: [{ ...account("one"), active: true }], claudeAccounts: [], googleAccounts: [], busy: false, onSave: save };
  const view = render(<WorkspaceMenuBar {...props} workspace={workspace} />);
  expect(screen.getAllByRole("radio")[0]).toBe(screen.getByRole("radio", { name: "Reset timeline" }));
  expect(screen.getByRole("radio", { name: "Reset timeline" })).toBeChecked();
  expect(await screen.findByRole("button", { name: "Show one Weekly limit" })).toHaveAttribute("aria-pressed", "true");
  await user.click(screen.getByRole("radio", { name: "Progress bars" }));
  expect(save).toHaveBeenCalledExactlyOnceWith({ menuBarStyle: "progress" });
  view.rerender(<WorkspaceMenuBar {...props} workspace={{ ...workspace, usage: { ...workspace.usage, menuBarStyle: "progress" } }} />);
  expect(screen.getByRole("radio", { name: "Progress bars" })).toBeChecked();
  expect(screen.getByRole("button", { name: "Show one 5-hour limit" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("button", { name: "Show one Weekly limit" })).toHaveAttribute("aria-pressed", "true");
  screen.getByRole("radio", { name: "Progress bars" }).focus();
  await user.keyboard("{ArrowRight}");
  expect(screen.getByRole("radio", { name: "Reset timeline" })).toHaveFocus();
  await user.keyboard(" ");
  expect(save).toHaveBeenLastCalledWith({ menuBarStyle: "resetTimeline" });
  view.rerender(<WorkspaceMenuBar {...props} workspace={{ ...workspace, usage: { ...workspace.usage, menuBarStyle: "resetTimeline" } }} />);
  expect(screen.getByRole("radio", { name: "Reset timeline" })).toBeChecked();
  expect(screen.getByRole("radio", { name: "Reset timeline" })).toHaveAccessibleDescription("The line shrinks as reset approaches.");
});

it("follows the live Codex account instead of a saved menu bar selection", async () => {
  api.codexProfileQuota.mockImplementation(async (id) => ({ provider: "codex", windows: [{ window: id === "one" ? "weekly" : "monthly", percent: 20 }] }));
  const workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["one", "two"], claudeAccountIds: [], usage: { ...DEFAULT_WORKSPACE_USAGE, menuBarAccountId: "one", activeAccounts: { codex: "one" } } };
  const props = { app: DEFAULT_APP_SETTINGS, claudeAccounts: [], googleAccounts: [], busy: false, onSave: vi.fn() };
  const view = render(<WorkspaceMenuBar {...props} workspace={workspace} accounts={[account("one"), { ...account("two"), active: true }]} />);
  expect(await screen.findByRole("button", { name: "Show two Monthly limit" })).toBeInTheDocument();
  expect(api.codexProfileQuota).not.toHaveBeenCalledWith("one");
  expect(screen.queryByRole("combobox", { name: "Menu bar account" })).not.toBeInTheDocument();
  view.rerender(<WorkspaceMenuBar {...props} workspace={workspace} accounts={[{ ...account("one"), active: true }, account("two")]} />);
  expect(await screen.findByRole("button", { name: "Show one Weekly limit" })).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Show two Monthly limit" })).not.toBeInTheDocument();
  view.rerender(<WorkspaceMenuBar {...props} workspace={workspace} accounts={[account("one"), account("two")]} />);
  expect(screen.queryByRole("group", { name: "Codex limits" })).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /limit/ })).not.toBeInTheDocument();
  view.rerender(<WorkspaceMenuBar {...props} workspace={workspace} accounts={[account("one"), account("two"), { ...account("outside"), active: true }]} />);
  expect(screen.queryByRole("group", { name: "Codex limits" })).not.toBeInTheDocument();
  expect(api.codexProfileQuota).not.toHaveBeenCalledWith("outside");
});

it("keeps visible limit targets in duration order after deselecting and reselecting", async () => {
  const user = userEvent.setup();
  api.codexProfileQuota.mockResolvedValue({ provider: "codex", windows: [{ window: "weekly", percent: 20 }, { window: "5-hour", percent: 30 }] });
  let workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["one"], usage: { ...DEFAULT_WORKSPACE_USAGE, accountWindows: { one: ["weekly", "5-hour"] } } };
  const save = vi.fn(async (patch) => { workspace = { ...workspace, usage: { ...workspace.usage, ...patch } }; view.rerender(<WorkspaceMenuBar {...props} workspace={workspace} />); });
  const props = { app: DEFAULT_APP_SETTINGS, accounts: [{ ...account("one"), active: true }], claudeAccounts: [], googleAccounts: [], busy: false, onSave: save };
  const view = render(<WorkspaceMenuBar {...props} workspace={workspace} />);
  await screen.findByRole("button", { name: "Show one Weekly limit" });
  const fiveHour = screen.getByRole("button", { name: "Show one 5-hour limit" });
  const labels = () => screen.getAllByRole("button", { name: / limit$/ }).map(el => el.getAttribute("aria-label"));
  const initial = labels();
  expect(initial).toEqual(["Show one 5-hour limit", "Show one Weekly limit"]);
  await user.click(fiveHour);
  expect(fiveHour).toHaveAttribute("aria-pressed", "false");
  expect(labels()).toEqual(initial);
  expect(screen.getByRole("button", { name: "Show one 5-hour limit" })).toBe(fiveHour);
  await user.click(fiveHour);
  expect(fiveHour).toHaveAttribute("aria-pressed", "true");
  expect(labels()).toEqual(initial);
});

it("saves the provider logo preference independently of providers and limits", async () => {
  const user = userEvent.setup(); const save = vi.fn();
  api.codexProfileQuota.mockResolvedValue({ provider: "codex", windows: [] });
  const workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["one"], usage: { ...DEFAULT_WORKSPACE_USAGE, showProviderLogos: false } };
  const props = { app: DEFAULT_APP_SETTINGS, accounts: [{ ...account("one"), active: true }], claudeAccounts: [], googleAccounts: [], busy: false, onSave: save };
  const view = render(<WorkspaceMenuBar {...props} workspace={workspace} />);
  const logos = screen.getByRole("switch", { name: "Show provider logos" });
  expect(logos).not.toBeChecked();
  await user.click(logos);
  expect(save).toHaveBeenLastCalledWith({ showProviderLogos: true });
  view.rerender(<WorkspaceMenuBar {...props} workspace={{...workspace,usage:{...workspace.usage,showProviderLogos:true}}} />);
  expect(logos).toBeChecked();
});

it("defaults the app logo on for legacy settings and independently saves its visibility", async () => {
  const user = userEvent.setup(); const save = vi.fn();
  api.codexProfileQuota.mockResolvedValue({ provider: "codex", windows: [] });
  const workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["one"], usage: { ...DEFAULT_WORKSPACE_USAGE, showAppLogo: undefined, showProviderLogos: true } };
  const props = { app: DEFAULT_APP_SETTINGS, accounts: [{ ...account("one"), active: true }], claudeAccounts: [], googleAccounts: [], busy: false, onSave: save };
  const view = render(<WorkspaceMenuBar {...props} workspace={workspace} />);
  const toggle = screen.getByRole("switch", { name: "Show app logo" });
  expect(toggle).toBeChecked();
  expect(toggle).not.toHaveAttribute("aria-describedby");
  expect(view.container.querySelector(".menubar-preview-mark")).toBeInTheDocument();
  toggle.focus(); await user.keyboard(" ");
  expect(save).toHaveBeenCalledExactlyOnceWith({ showAppLogo: false });
  view.rerender(<WorkspaceMenuBar {...props} workspace={{ ...workspace, usage: { ...workspace.usage, showAppLogo: false } }} />);
  expect(toggle).toHaveFocus();
  expect(toggle).not.toBeChecked();
  expect(view.container.querySelector(".menubar-preview-mark")).not.toBeInTheDocument();
  expect(screen.getByRole("switch", { name: "Show provider logos" })).toBeChecked();
  expect(view.container.querySelector(".menubar-preview-sample .menubar-provider-mark")).toBeInTheDocument();
  view.rerender(<WorkspaceMenuBar {...props} busy workspace={{ ...workspace, usage: { ...workspace.usage, showAppLogo: false } }} />);
  await user.click(toggle);
  expect(save).toHaveBeenCalledTimes(1);
  await user.click(screen.getByRole("radio", { name: "Percentages" }));
  expect(save).toHaveBeenCalledTimes(1);
});


it.each([ ["plus", "5-hour", "Weekly"], ["pro", "Weekly", "5-hour"] ])("defaults Codex %s to its preferred limit and both logos, preserving manual choices", async (plan, selected, other) => {
  api.codexProfileQuota.mockResolvedValue({ provider: "codex", windows: [{ window: "rolling", percent: 20 }, { window: "weekly", percent: 40 }] });
  const workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["one"], usage: { ...DEFAULT_WORKSPACE_USAGE } };
  const props = { workspace, app: DEFAULT_APP_SETTINGS, accounts: [{ ...account("one"), active: true, plan }], claudeAccounts: [], googleAccounts: [], busy: false, onSave: vi.fn().mockResolvedValue(undefined) };
  const view = render(<WorkspaceMenuBar {...props} />);
  expect(await screen.findByRole("button", { name: `Show one ${selected} limit` })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("button", { name: `Show one ${other} limit` })).toHaveAttribute("aria-pressed", "false");
  expect(screen.getByRole("switch", { name: "Show app logo" })).toBeChecked();
  expect(screen.getByRole("switch", { name: "Show provider logos" })).toBeChecked();
  view.rerender(<WorkspaceMenuBar {...props} workspace={{ ...workspace, usage: { ...workspace.usage, showAppLogo: false, showProviderLogos: false, accountWindows: { one: [other === "Weekly" ? "weekly" : "5-hour"] } } }} />);
  expect(screen.getByRole("button", { name: `Show one ${other} limit` })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("button", { name: `Show one ${selected} limit` })).toHaveAttribute("aria-pressed", "false");
  expect(screen.getByRole("switch", { name: "Show app logo" })).not.toBeChecked();
  expect(screen.getByRole("switch", { name: "Show provider logos" })).not.toBeChecked();
});

it("offers loaded Antigravity account limits without requiring an active external login", async () => {
  api.antigravityAccountQuota.mockResolvedValue({ provider: "antigravity", windows: [{ window: "Gemini · Weekly", percent: 51 }] });
  const workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: [], antigravityAccountIds: ["saved"], usage: { ...DEFAULT_WORKSPACE_USAGE, menuBarProviders: ["antigravity"] } };
  render(<WorkspaceMenuBar workspace={workspace} app={DEFAULT_APP_SETTINGS} accounts={[]} claudeAccounts={[]} googleAccounts={[googleAccount("saved")]} busy={false} onSave={vi.fn()} />);
  expect(await screen.findByRole("button", { name: "Show saved Gemini · Weekly limit" })).toBeVisible();
  expect(screen.queryByText("No active Antigravity account.")).not.toBeInTheDocument();
  expect(api.antigravityAccountQuota).toHaveBeenCalledWith("saved", true);
});

it("omits provider sections without an eligible loaded account", () => {
  const workspace: Workspace = { id: "studio", name: "Studio", accent: "#007aff", accountIds: ["inactive"], antigravityAccountIds: ["missing"], usage: { ...DEFAULT_WORKSPACE_USAGE } };
  render(<WorkspaceMenuBar workspace={workspace} app={DEFAULT_APP_SETTINGS} accounts={[account("inactive")]} claudeAccounts={[]} googleAccounts={[]} busy={false} onSave={vi.fn()} />);
  expect(screen.queryByRole("group", { name: "Codex limits" })).not.toBeInTheDocument();
  expect(screen.queryByRole("group", { name: "Antigravity limits" })).not.toBeInTheDocument();
});
