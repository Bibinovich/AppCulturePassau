## 2026-06-17 - External Links Accessibility in React Native Web
**Learning:** Icon-only buttons that open external URLs (using `Linking.openURL`) are poorly announced by screen readers. Applying `accessibilityRole="link"` instead of `"button"` alongside a descriptive `accessibilityLabel` accurately conveys the action and destination to assistive technologies.
**Action:** When creating icon-only buttons that navigate externally, always combine `accessibilityRole="link"` with a specific `accessibilityLabel`.
