## 2025-02-15 - ARIA labels for icon-only external links
**Learning:** Icon-only social links using `Linking.openURL` in React Native lack context for screen readers and aren't announced as links by default.
**Action:** Always provide `accessibilityLabel` with descriptive text and explicitly set `accessibilityRole="link"` for elements that navigate externally.
