## 2026-06-10 - External Links Accessibility in React Native Web
**Learning:** Icon-only buttons that open external URLs (using `Linking.openURL`) in React Native Web should use `accessibilityRole="link"` rather than `"button"` to provide accurate semantic meaning to screen readers.
**Action:** Always apply `accessibilityRole="link"` alongside a descriptive `accessibilityLabel` when building external hyperlink icon buttons.
