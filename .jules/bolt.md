## 2026-06-20 - WeakMap Caching for Filter Hooks
**Learning:** When custom hooks return filtering functions for stable arrays (like mock data), multiple components or renders can trigger repeated O(N) operations.
**Action:** Use a `WeakMap` inside the hook's `useMemo` block to cache filtered results keyed by the input array reference, turning repeated O(N) operations into O(1) lookups.
