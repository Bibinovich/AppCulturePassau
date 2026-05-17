## 2024-03-24 - Accessibility role for external links in React Native Web
**Learning:** When using `<Pressable>` elements as external hyperlinks (e.g. via `Linking.openURL`), they should be assigned `accessibilityRole="link"` rather than `"button"` to ensure screen readers announce them properly as links.
**Action:** Apply `accessibilityRole="link"` to icon-only interactive elements acting as links.
