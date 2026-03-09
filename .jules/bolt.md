## 2024-03-09 - Memoize searchable strings before query-dependent filters
**Learning:** In React Native screens with search inputs, recalculating lowered strings and mapping over arrays (like tags) on every keystroke in a `useMemo` dependent on the `search` state causes significant typing lag as data scales.
**Action:** Always pre-compute a `_searchableText` string containing all indexable fields in a separate `useMemo` that ONLY depends on the base dataset (e.g. `allProfilesData`). The `search`-dependent memo should only execute simple `.includes()` checks.
