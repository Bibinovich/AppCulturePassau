
## 2024-05-15 - Icon-Only External Links Accessibility
**Learning:** Icon-only buttons in React Native Web that act as external hyperlinks (e.g., using `Linking.openURL`) are not properly announced as links by screen readers if they lack roles and labels.
**Action:** Always explicitly set `accessibilityRole="link"` (not "button") and provide a descriptive `accessibilityLabel` for icon-only external links to ensure screen readers announce them properly.
