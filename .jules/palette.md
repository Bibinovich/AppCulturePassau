## 2024-05-18 - Accessibility for icon-only external links in React Native Web
**Learning:** Icon-only buttons in React Native Web that act as external hyperlinks need specific accessibility handling to be properly announced by screen readers.
**Action:** Explicitly set `accessibilityRole="link"` instead of `"button"` and provide a descriptive `accessibilityLabel` for any icon-only `Pressable` elements using `Linking.openURL`.
