## 2026-06-23 - External Links Accessibility in React Native Web
**Learning:** When using `<Pressable>` with `Linking.openURL` for external links (like social icons), screen readers need explicitly declared context. If unspecified, it might be treated as a generic button or interactive element without communicating its destination.
**Action:** Always apply `accessibilityRole="link"` and a clear `accessibilityLabel` (e.g., "Visit our Instagram page") to icon-only external links in React Native to ensure screen readers properly announce the interaction intent to users.
