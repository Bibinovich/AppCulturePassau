## 2024-06-09 - Memoizing returned utility functions with WeakMap
**Learning:** Returning an unmemoized filtering function from a custom hook (like `useLocationFilter`) causes O(N) array filtering to re-execute repeatedly on every render or state change (e.g., search queries) when that function is called inline.
**Action:** Use a `WeakMap` inside the hook to cache the filtered array reference based on the input array, turning repeated calls into O(1) lookups and significantly reducing unnecessary processing.
