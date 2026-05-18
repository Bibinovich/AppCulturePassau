## 2024-05-18 - Accessibility roles for external links
**Learning:** External links using `Linking.openURL` in React Native Web should use `accessibilityRole="link"` instead of the default button role for better screen reader semantics.
**Action:** Always verify that interactive elements opening URLs have both a descriptive `accessibilityLabel` and `accessibilityRole="link"`.
