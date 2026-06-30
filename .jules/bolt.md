## 2024-06-30 - Optimize useLocationFilter with WeakMap
**Learning:** React custom hooks that return filtering functions for stable arrays can be optimized using a WeakMap to cache the filtered results using the input array reference as the key. This turns repeated O(N) filtering operations into O(1) lookups.
**Action:** Always consider using WeakMap caching inside useMemo when returning a filter function intended for stable data arrays.
