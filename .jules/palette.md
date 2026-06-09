## 2026-06-09 - Accessible Icon-Only Hyperlinks
**Learning:** In React Native Web, icon-only buttons that trigger `Linking.openURL` lack context for screen readers and are natively announced as generic interactive elements instead of external links.
**Action:** Always apply `accessibilityRole="link"` (instead of "button") and a descriptive `accessibilityLabel` to `Pressable` elements that act as external links.
