## 2024-05-24 - Accessibility Roles for External Links in React Native Web
**Learning:** Icon-only buttons in React Native Web that act as external hyperlinks (e.g., using `Linking.openURL`) need `accessibilityRole="link"` instead of `"button"` for screen readers to correctly identify their behavior.
**Action:** Always use `accessibilityRole="link"` and provide a descriptive `accessibilityLabel` for Pressable components that open external URLs.
