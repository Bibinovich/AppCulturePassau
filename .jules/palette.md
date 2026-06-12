## 2026-06-12 - External Link Accessibility in React Native Web
**Learning:** Icon-only <Pressable> components acting as external links (e.g., using Linking.openURL) in this app are not announced as links by screen readers by default. They need explicit accessibilityRole="link" and accessibilityLabel attributes.
**Action:** Always apply accessibilityRole="link" and a descriptive accessibilityLabel when implementing icon-only external links in React Native Web.
