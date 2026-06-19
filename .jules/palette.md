## 2026-06-19 - External Links Accessibility Role
**Learning:** Icon-only buttons acting as external links in React Native Web components (like SocialLinksBar) need `accessibilityRole="link"` instead of `"button"` for screen readers to correctly identify them as hyperlinks.
**Action:** Always verify `accessibilityRole="link"` and descriptive `accessibilityLabel` are explicitly set when using `Linking.openURL` in Pressable components.
