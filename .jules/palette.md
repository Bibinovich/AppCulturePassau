## 2024-05-18 - Accessibility Props for Social Links
**Learning:** Icon-only external links in React Native should use `accessibilityRole="link"` along with an `accessibilityLabel` instead of `"button"`.
**Action:** Always check `Linking.openURL` usages to see if they are missing a "link" role and appropriate label.
