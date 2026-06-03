## 2026-06-03 - Accessible external links

**Learning:** Icon-only buttons in React Native Web acting as external hyperlinks (e.g., using `Linking.openURL`) are completely invisible to screen readers without explicit accessibility properties.
**Action:** Always apply `accessibilityRole="link"` (instead of button) and a descriptive `accessibilityLabel` to `<Pressable>` elements wrapping icons that open external URLs.
