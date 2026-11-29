import { describe, expect, it, beforeEach } from "vitest";
import {
  applyDisplayPrefs,
  accentStyle,
  DEFAULT_DISPLAY_PREFS,
  DISPLAY_PREFS_KEY,
  loadDisplayPrefs,
  resetDisplayPrefs,
  saveDisplayPrefs,
} from "./displayPrefs";

beforeEach(() => {
  localStorage.clear();
});

describe("displayPrefs", () => {
  it("discards the retired automatic-update opt-out on load and subsequent saves", () => {
    localStorage.setItem(DISPLAY_PREFS_KEY, JSON.stringify({ ...DEFAULT_DISPLAY_PREFS, checkUpdatesOnLaunch: false, theme: "light" }));
    const loaded = loadDisplayPrefs();
    expect(loaded).not.toHaveProperty("checkUpdatesOnLaunch");
    expect(loaded.theme).toBe("light");
    saveDisplayPrefs(loaded);
    expect(JSON.parse(localStorage.getItem(DISPLAY_PREFS_KEY)!)).not.toHaveProperty("checkUpdatesOnLaunch");
  });
  it("migrates retired deadline and clock modes to remaining and 24-hour time", () => {
    localStorage.setItem(DISPLAY_PREFS_KEY, JSON.stringify({ theme: "light", deadlineDisplay: "invalid", timeFormat: "invalid" }));
    expect(loadDisplayPrefs()).toMatchObject({ theme: "light", deadlineDisplay: "remaining", timeFormat: "24h" });
    saveDisplayPrefs({ ...DEFAULT_DISPLAY_PREFS, deadlineDisplay: "date", timeFormat: "12h" });
    expect(loadDisplayPrefs()).toMatchObject({ deadlineDisplay: "remaining", timeFormat: "24h" });
    expect(JSON.parse(localStorage.getItem(DISPLAY_PREFS_KEY)!)).toMatchObject({ deadlineDisplay: "remaining", timeFormat: "24h" });
    localStorage.setItem(DISPLAY_PREFS_KEY, JSON.stringify({ deadlineDisplay: "date", timeFormat: "12h" }));
    expect(loadDisplayPrefs()).toMatchObject({ deadlineDisplay: "remaining", timeFormat: "24h" });
    expect(resetDisplayPrefs()).toMatchObject({ deadlineDisplay: "remaining", timeFormat: "24h" });
  });
  it("returns defaults when nothing is stored", () => {
    expect(loadDisplayPrefs()).toEqual(DEFAULT_DISPLAY_PREFS);
  });

  it("round-trips prefs through localStorage", () => {
    saveDisplayPrefs({ ...DEFAULT_DISPLAY_PREFS, compactRows: true });
    expect(loadDisplayPrefs().compactRows).toBe(true);
  });

  it("ignores malformed payloads and falls back to defaults", () => {
    localStorage.setItem(DISPLAY_PREFS_KEY, "{not json");
    expect(loadDisplayPrefs()).toEqual(DEFAULT_DISPLAY_PREFS);
  });

  it("resets to defaults and clears storage", () => {
    saveDisplayPrefs({ ...DEFAULT_DISPLAY_PREFS, compactRows: true });
    expect(resetDisplayPrefs()).toEqual(DEFAULT_DISPLAY_PREFS);
    expect(localStorage.getItem(DISPLAY_PREFS_KEY)).toBeNull();
  });

  it("migrates legacy prefs without theme/accent to defaults", () => {
    localStorage.setItem(
      DISPLAY_PREFS_KEY,
      JSON.stringify({ showDetails: false, compactRows: true }),
    );
    const prefs = loadDisplayPrefs();
    expect(prefs.showDetails).toBe(false);
    expect(prefs.theme).toBe("dark");
    expect(prefs.accent).toBe(DEFAULT_DISPLAY_PREFS.accent);
  });

  it("rejects invalid theme/accent values", () => {
    localStorage.setItem(
      DISPLAY_PREFS_KEY,
      JSON.stringify({ ...DEFAULT_DISPLAY_PREFS, theme: "neon", accent: "red" }),
    );
    const prefs = loadDisplayPrefs();
    expect(prefs.theme).toBe(DEFAULT_DISPLAY_PREFS.theme);
    expect(prefs.accent).toBe(DEFAULT_DISPLAY_PREFS.accent);
  });

  it("paints data-theme and accent vars onto <html>", () => {
    applyDisplayPrefs({ theme: "light" });
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(document.documentElement.style.getPropertyValue("--accent")).toBe("#64c998");
    expect(document.documentElement.style.getPropertyValue("--accent-hover")).not.toBe("");
    expect(document.documentElement.style.getPropertyValue("--accent-bg")).toContain("rgba(");
  });

  it.each(["#007aff", "#2f9e6e", "#ffff00", "#ffffff", "#000000"])("keeps white action labels readable for %s without changing identity", (accent) => {
    const colors = accentStyle(accent);
    expect(colors["--accent"]).toBe(accent);
    for (const key of ["--accent-action", "--accent-action-hover"]) {
      const rgb = colors[key].slice(1).match(/.{2}/g)!.map((value) => parseInt(value, 16) / 255);
      const channels = rgb.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
      const luminance = channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
      expect(1.05 / (luminance + 0.05)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
