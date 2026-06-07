## 2026-06-07 - Accessibility roles for external hyperlinks in React Native Web
**Learning:** When applying accessibility roles to icon-only buttons in React Native Web that act as external hyperlinks (e.g., using `Linking.openURL`), it is crucial to explicitly set `accessibilityRole="link"` instead of `"button"`.
**Action:** Always verify the interaction type; if it navigates to an external URL, use the "link" role and provide a descriptive `accessibilityLabel` so screen readers announce it correctly.
