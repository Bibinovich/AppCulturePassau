## 2024-04-13 - Accessibility labels on icon-only buttons
**Learning:** Added `accessibilityRole="button"` and `accessibilityLabel` to `Pressable` elements containing only an `Ionicons` component. Without these, screen readers announce "clickable" without context, leading to a poor accessibility experience.
**Action:** When creating or modifying `Pressable` components that only contain icons, always add descriptive `accessibilityLabel` and `accessibilityRole="button"` attributes.
