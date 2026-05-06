## 2024-05-24 - Accessibility Role for External Links
**Learning:** Icon-only buttons in React Native Web that act as external hyperlinks using `Linking.openURL` are frequently lacking descriptive roles. Setting `accessibilityRole="link"` is specifically required for correct screen reader semantics instead of the default `"button"` role.
**Action:** Always apply `accessibilityRole="link"` along with a descriptive `accessibilityLabel` to icon-only external link components in this design system.
