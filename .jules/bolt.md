## 2026-05-07 - Optimizing FlatList calculations
**Learning:** Combining inline `filter().reduce()` in React Native components causes O(n) calculations on every render, slowing down lists.
**Action:** Used `useMemo` to compute totals in a single pass O(n) and cached the result, along with `memo()` and `useCallback` for `FlatList` items.
