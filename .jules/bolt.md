## 2026-06-16 - Cache stable array filtering with WeakMap
**Learning:** Returning a filtering function from a custom hook that processes stable mock data arrays triggers O(N) redundant filtering operations during re-renders.
**Action:** Use a `WeakMap` inside a `useMemo` block to cache the filtered results using the input array reference as the key. This transforms repeated O(N) filtering operations into O(1) lookups.
