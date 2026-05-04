## 2024-05-04 - React Native Web External Link Accessibility
**Learning:** Icon-only buttons in React Native Web that act as external hyperlinks (using `Linking.openURL`) are often mistakenly assigned the default button role, which provides incorrect context to screen readers.
**Action:** Explicitly set `accessibilityRole="link"` instead of `"button"`, and provide a descriptive `accessibilityLabel` (and optionally `accessibilityHint`) for these components to ensure screen readers announce them properly as links.
