## 2025-02-15 - Accessibility for External Link Icons
**Learning:** In React Native Web, icon-only buttons that trigger `Linking.openURL` are not automatically recognized as links by screen readers, which makes their purpose unclear to users relying on assistive technologies.
**Action:** Always explicitly apply `accessibilityRole="link"` and descriptive `accessibilityLabel`s (e.g., "Visit our website") to icon-only `Pressable` elements that act as external hyperlinks.
