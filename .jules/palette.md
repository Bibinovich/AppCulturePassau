## 2024-04-23 - Accessible Link Buttons in React Native Web
**Learning:** When applying accessibility roles to icon-only buttons in React Native Web that act as external hyperlinks (e.g., using `Linking.openURL`), using `accessibilityRole="link"` instead of `"button"` accurately conveys the interaction type to screen readers, improving the UX.
**Action:** Always use `accessibilityRole="link"` and add a descriptive `accessibilityLabel` for `<Pressable>` elements that function as external links.
