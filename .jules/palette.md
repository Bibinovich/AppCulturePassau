# Palette's Journal
## 2026-06-16 - Accessibility for icon-only external links
**Learning:** React Native Web <Pressable> components that function as external links but only contain an icon require both accessibilityRole="link" and a descriptive accessibilityLabel for screen readers to interpret them correctly, rather than being default or button.
**Action:** Always apply accessibilityRole="link" and descriptive accessibilityLabel to icon-only links navigating to external URLs using Linking.openURL().
