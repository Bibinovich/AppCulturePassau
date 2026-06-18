## 2026-06-18 - Stable Array Filter Caching
**Learning:** React custom hooks returning filter functions for stable arrays can cause repeated O(N) operations on every keystroke or re-render.
**Action:** Use a `WeakMap` inside the `useMemo` block to cache results using the input array reference as the key, turning O(N) operations into O(1) lookups.
