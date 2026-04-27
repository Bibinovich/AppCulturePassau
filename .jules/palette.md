## 2026-04-27 - External Links Accessibility Role
**Learning:** When using React Native Web, icon-only buttons that act as external hyperlinks (e.g. using Linking.openURL) should have accessibilityRole="link" instead of "button" to correctly communicate their interaction type to screen readers.
**Action:** Always apply accessibilityRole="link" and descriptive accessibilityLabels to Pressable elements that open external links.
