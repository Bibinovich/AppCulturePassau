## 2025-06-06 - Accessible External Links

**Learning:** Icon-only buttons in React Native Web that use `Linking.openURL` to open an external web page must have `accessibilityRole="link"` (instead of `"button"`) along with a descriptive `accessibilityLabel`.
**Action:** Always verify if a `Pressable` element acts as an external hyperlink. If it does, ensure it gets the appropriate link role and label for screen readers.
