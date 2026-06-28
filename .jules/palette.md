## 2026-06-28 - ARIA labels and Link Roles for External Hyperlink Buttons
**Learning:** Icon-only buttons in React Native Web that act as external hyperlinks using `Linking.openURL` need explicit `accessibilityRole="link"` and `accessibilityLabel` properties so screen readers announce them properly instead of as ambiguous generic buttons.
**Action:** Always apply `accessibilityRole="link"` and descriptive `accessibilityLabel` properties to external URL-opening buttons (e.g., social links).
