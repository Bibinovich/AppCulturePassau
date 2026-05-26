## 2025-05-26 - Missing Accessibility Roles on Icon-Only Pressables
**Learning:** React Native Web `<Pressable>` components acting as icon-only buttons in this codebase frequently omit `accessibilityLabel` and `accessibilityRole`, rendering them confusing or invisible to screen readers.
**Action:** Always add both `accessibilityLabel` and `accessibilityRole="button"` to any `<Pressable>` that contains only an `<Ionicons>` without visible text, ensuring the label clearly describes the action or destination.
