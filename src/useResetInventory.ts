import { useCallback, useEffect, useMemo, useRef } from "react";
import { codexBankedResets, type BankedResetInventory, type QuotaSet } from "./api";

/** One view-scoped inventory read per account/refresh; never persist reset data. */
export function useResetInventory(scope: string, quotas: Record<string, QuotaSet | null>) {
  const cache = useMemo(() => new Map<string, Promise<BankedResetInventory>>(), [scope]);
  const current = useRef(cache);
  current.current = cache;
  const read = useCallback((id: string) => {
    let pending = cache.get(id);
    if (!pending) {
      pending = codexBankedResets(id).catch(error => { cache.delete(id); throw error; });
      cache.set(id, pending);
    }
    return pending;
  }, [cache]);
  useEffect(() => {
    for (const [id, quota] of Object.entries(quotas)) {
      if (!quota?.error && (quota?.resetCredits?.availableCount ?? 0) > 0) void read(id).catch(() => {});
    }
  }, [quotas, read]);
  return useCallback(async (id: string) => {
    const data = await read(id);
    return current.current === cache ? data : null;
  }, [read, cache]);
}
