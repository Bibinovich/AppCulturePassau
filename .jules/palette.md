## 2024-05-03 - Icon-Only External Links & Complex State Announcements
**Learning:** React Native Web icon-only buttons that open external URLs need `accessibilityRole="link"` rather than `"button"`, and complex components like filter chips require custom `accessibilityLabel` strings to announce embedded counts and state correctly.
**Action:** Always set `accessibilityRole="link"` for `Linking.openURL` pressables and combine text, state, and badges into a single descriptive `accessibilityLabel` for complex interactive elements.
