## 2024-04-24 - React Native Web Icon-Only External Links
**Learning:** When applying accessibility roles to icon-only buttons in React Native Web that act as external hyperlinks (e.g., using `Linking.openURL`), use `accessibilityRole="link"` instead of `"button"`.
**Action:** Always verify if a `Pressable` opens a URL and use `accessibilityRole="link"` alongside a descriptive `accessibilityLabel` for screen readers.
