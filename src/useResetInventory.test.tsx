import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import { useResetInventory } from "./useResetInventory";
import type { BankedResetInventory } from "./api";
const read = vi.hoisted(() => vi.fn());
vi.mock("./api", () => ({ codexBankedResets: read }));
afterEach(() => { cleanup(); vi.resetAllMocks(); });
const inventory: BankedResetInventory = { availableCount: 1, credits: [], pendingCredit: null, usage: { provider: "codex" } };
it("deduplicates prefetch/open reads and rejects results from a previous scope", async () => {
  const resolves: ((value: BankedResetInventory) => void)[] = [];
  read.mockImplementation(() => new Promise<BankedResetInventory>(r => { resolves.push(r); }));
  const quotas = { one: { provider: "codex", resetCredits: { availableCount: 1, planType: "plus" } } };
  const hook = renderHook(({scope}) => useResetInventory(scope, quotas), {initialProps:{scope:"first"}});
  const pending = hook.result.current("one");
  expect(read).toHaveBeenCalledTimes(1);
  hook.rerender({scope:"second"});
  expect(read).toHaveBeenCalledTimes(2);
  // A late first-scope completion cannot be used for the new view.
  const second = hook.result.current("one");
  await act(async () => { resolves[0](inventory); resolves[1](inventory); });
  expect(await second).toBe(inventory);
  expect(read).toHaveBeenCalledTimes(2);
  expect(await pending).toBeNull();
});
it("retries failed prefetch instead of caching the failure", async () => {
  read.mockRejectedValueOnce(new Error("offline")).mockResolvedValue(inventory);
  const quotas = { one: { provider: "codex", resetCredits: { availableCount: 1, planType: "plus" } } };
  const hook = renderHook(() => useResetInventory("scope", quotas));
  await waitFor(() => expect(read).toHaveBeenCalledTimes(1));
  await act(async () => { await Promise.resolve(); });
  expect(await hook.result.current("one")).toBe(inventory);
  expect(read).toHaveBeenCalledTimes(2);
});
