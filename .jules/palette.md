## 2025-05-29 - Accessibility roles for external link buttons
**Learning:** Icon-only buttons that act as external links (using Linking.openURL) require `accessibilityRole="link"` rather than the default button role to properly inform screen reader users of the navigation context.
**Action:** Always apply `accessibilityRole="link"` along with a descriptive `accessibilityLabel` when using `<Pressable>` to open external URLs.
