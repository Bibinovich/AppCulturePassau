## 2026-06-04 - External Links Accessibility in Social Bars
**Learning:** For icon-only external hyperlinks in React Native Web using Linking.openURL, we should use accessibilityRole="link" instead of "button", along with a descriptive accessibilityLabel so screen readers understand it's navigating externally.
**Action:** Always apply accessibilityRole="link" and an accessibilityLabel to icon-only pressables that open external URLs.
