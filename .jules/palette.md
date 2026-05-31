## 2026-05-31 - Accessible Icon-Only Links in React Native
**Learning:** When creating icon-only buttons in React Native Web that act as external hyperlinks (e.g., using `Linking.openURL`), it's critical to explicitly set `accessibilityRole="link"` and provide a descriptive `accessibilityLabel` for screen readers. By default, these elements lack any semantic meaning or context.
**Action:** Always apply `accessibilityRole="link"` and descriptive `accessibilityLabel`s to icon-only `<Pressable>` elements that open URLs.
