## 2024-05-20 - Pressable Accessibility Pattern
**Learning:** Custom interactive components built with `Pressable` that have multiple text elements or counts (like FilterChips) are read out awkwardly by screen readers.
**Action:** Always verify that complex `Pressable` components include `accessibilityRole="button"`, appropriate `accessibilityState` (like selected), and a combined `accessibilityLabel` that clearly describes the component and its state.
