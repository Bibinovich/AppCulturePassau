## 2024-05-14 - Use link role for external URLs

**Learning:** Icon-only buttons that act as external hyperlinks (e.g., using `Linking.openURL`) should have `accessibilityRole="link"` instead of `"button"`.
**Action:** Explicitly set `accessibilityRole="link"` and provide a descriptive `accessibilityLabel` for screen readers when using `Pressable` for external links.
