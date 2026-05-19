## 2024-05-18 - Accessibility roles for icon-only external links
**Learning:** Icon-only buttons in React Native Web acting as external hyperlinks (e.g. `Linking.openURL`) need `accessibilityRole="link"` instead of `"button"`, along with a descriptive `accessibilityLabel`, for screen readers to properly announce them and communicate their navigation behavior.
**Action:** Always apply both `accessibilityRole="link"` and descriptive `accessibilityLabel` attributes to icon-only `Pressable`s triggering external linking.
