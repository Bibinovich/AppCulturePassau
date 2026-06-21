## 2026-06-21 - External Link Accessibility
**Learning:** Icon-only buttons that open external URLs (e.g., using Linking.openURL) in React Native Web should use accessibilityRole="link" rather than "button", alongside a descriptive accessibilityLabel.
**Action:** Always verify that external links have the "link" role and context-aware labels to ensure screen readers announce them properly.
