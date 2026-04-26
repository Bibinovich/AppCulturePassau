## 2024-04-26 - Add proper accessibility to icon-only external links
**Learning:** Icon-only external link buttons (using `Pressable` in React Native) must have `accessibilityRole="link"` (rather than just button) and a descriptive `accessibilityLabel` for screen readers.
**Action:** Always add `accessibilityRole="link"` and an `accessibilityLabel` to `Pressable` elements containing only icons when they are used to navigate to external URLs (e.g., `Linking.openURL`).
