## 2026-04-15 - External Link Buttons Accessibility
**Learning:** Icon-only buttons in React Native Web that act as external hyperlinks (e.g., using `Linking.openURL`) should use `accessibilityRole="link"` instead of `"button"` to accurately convey their function to screen readers.
**Action:** Always apply `accessibilityRole="link"` and a descriptive `accessibilityLabel` when implementing icon-only external links.
