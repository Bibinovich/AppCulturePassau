## 2026-05-10 - Accessibility for icon-only links
**Learning:** Icon-only buttons acting as external links in React Native Web need `accessibilityRole="link"` and descriptive `accessibilityLabel`s for screen readers to interpret them correctly.
**Action:** When creating icon-only external links using `Pressable`, always add `accessibilityRole="link"` and a descriptive `accessibilityLabel` string.
