## 2026-06-12 - Hook Array Filtering WeakMap Cache
**Learning:** Returning a dynamic filtering function from a custom hook can cause unnecessary O(N) recalculations on every re-render when filtering stable arrays (like mock data), especially when triggered by frequent state changes like search keystrokes.
**Action:** Use a WeakMap inside a useMemo block to cache the filtered results using the input array reference as the key, turning repeated O(N) filtering operations into O(1) lookups.
