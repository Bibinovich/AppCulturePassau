## 2026-06-22 - External Link Accessibility
**Learning:** Icon-only buttons that act as external hyperlinks in React Native Web must use `accessibilityRole="link"` instead of `"button"`, along with a descriptive `accessibilityLabel`, to be properly announced by screen readers.
**Action:** Always verify the intended action of a Pressable component and assign the appropriate `accessibilityRole`.
