## 2024-05-24 - Memoizing custom filter functions

**Learning:** The `useLocationFilter` hook returns a `filterByLocation` function. Several components call `filterByLocation(sampleData)` multiple times during rendering. Since `filterByLocation` dynamically filters arrays on the fly, calling it directly inside component render cycles (and multiple times) leads to redundant processing and creates new array instances, which can trigger unnecessary re-renders in child components.
**Action:** When a custom filter function (like `filterByLocation`) returns new array instances, I should call it exactly once per dataset within a `useMemo` block, and reuse that memoized array for subsequent calculations (like deriving `trending`, `filtered`, or `popular` categories).
