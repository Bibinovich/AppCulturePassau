## 2024-05-24 - Adding Accessibility to External Links in React Native Web
**Learning:** Icon-only `<Pressable>` elements used for external links via `Linking.openURL` lack semantics and screen reader context.
**Action:** Always add `accessibilityRole="link"` and a descriptive `accessibilityLabel` to such elements.
