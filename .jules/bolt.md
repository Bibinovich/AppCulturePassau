## 2024-07-06 - Cache filtering operations for stable arrays
**Learning:** When a React custom hook returns a filtering function that gets called inside `useMemo` dependencies (like during search keystrokes) on stable arrays (like mock data), it can cause repeated O(N) operations on every keystroke.
**Action:** Use a `WeakMap` inside a `useMemo` block that returns the filtering function to cache the filtered results using the input array reference as the key. This turns repeated O(N) filtering into O(1) lookups.
