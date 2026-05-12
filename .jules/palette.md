## 2024-03-24 - Accessibility role for external links in React Native Web
**Learning:** When using `Pressable` with `Linking.openURL` to create external links in React Native Web, screen readers won't announce them as links if they just contain an icon. They need `accessibilityRole="link"` instead of the default role or `"button"`, as well as a descriptive `accessibilityLabel`.
**Action:** Always add `accessibilityRole="link"` and an `accessibilityLabel` to icon-only `Pressable` elements that act as external hyperlinks.
