## 2024-05-23 - Accessibility of icon-only Pressable elements
**Learning:** Many icon-only `<Pressable>` components acting as buttons or links in this application lack `accessibilityLabel` and `accessibilityRole` attributes, making them unusable for screen reader users.
**Action:** When adding or modifying icon-only `<Pressable>` components or buttons, always include a descriptive `accessibilityLabel` and apply `accessibilityRole="button"` (or "link" if external) to ensure proper screen reader navigation.
