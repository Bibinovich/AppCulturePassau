## 2024-05-09 - Accessibility Roles for External Links
**Learning:** React Native Web icon-only Pressables acting as external links require `accessibilityRole="link"` to inform screen readers of their navigation intent, rather than defaulting to 'button' or no role.
**Action:** Always verify `Linking.openURL` interactions have `accessibilityRole="link"` and descriptive `accessibilityLabel`s for social or external site icons.
