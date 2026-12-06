# Efficiency & Performance — ScamShield AI

- **Zero Heavy Charting Libraries:** Threat radar map and signal sparklines are pure inline SVGs.
- **SHA-256 LRU Response Cache:** 100-entry in-memory cache (`server/cache.ts`) serves repeat scam/URL analyses in <10ms.
- **React Memoization:** Components are wrapped in `React.memo` with `useMemo`/`useCallback` hooks.
- **Offline-First Persistence:** `storageService.ts` wraps `localStorage` with `safeParse<T>()`.
