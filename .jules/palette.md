## 2024-03-19 - Added ARIA labels to icon-only buttons
**Learning:** Found that multiple icon-only `Pressable` components in the event details view lack `accessibilityLabel`, `accessibilityRole`, and `accessibilityState` props, making them inaccessible to screen readers.
**Action:** Always ensure that any `Pressable` wrapping an icon-only component receives appropriate React Native accessibility props (`accessibilityRole`, `accessibilityLabel`, and if applicable, `accessibilityState`).
