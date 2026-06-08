## 2026-06-08 - External Links Accessibility
**Learning:** When creating icon-only external links in React Native Web using `Linking.openURL`, it's crucial to explicitly set `accessibilityRole="link"` instead of letting it default to a button or nothing, to ensure screen readers announce it properly alongside a descriptive `accessibilityLabel`.
**Action:** Always apply `accessibilityRole="link"` and `accessibilityLabel` to icon-only `<Pressable>` components that navigate to external URLs.
