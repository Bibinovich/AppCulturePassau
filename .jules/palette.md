## 2024-XX-XX - Icon-only buttons lacking ARIA labels
**Learning:** Found multiple instances of icon-only `Pressable` components in React Native Web missing accessibility attributes, particularly `accessibilityLabel` and `accessibilityRole`.
**Action:** Always add descriptive `accessibilityLabel` and appropriate `accessibilityRole="button"` (or `"link"`) to icon-only buttons to ensure screen readers announce them properly.
