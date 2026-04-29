## 2026-04-29 - Add accessibility labels and roles to SocialLinksBar
**Learning:** When applying accessibility roles to icon-only buttons in React Native Web that act as external hyperlinks (e.g., using `Linking.openURL`), use `accessibilityRole="link"` instead of `"button"`.
**Action:** Always add `accessibilityRole="link"` and an `accessibilityLabel` to icon-only `Pressable` elements that open URLs.
