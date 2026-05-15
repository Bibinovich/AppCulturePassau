## 2025-02-23 - Accessibility roles for external links
**Learning:** The app's icon-only `Pressable` components acting as external links via `Linking.openURL` frequently omit accessibility roles and labels, causing screen readers to treat them as unlabelled buttons.
**Action:** Explicitly set `accessibilityRole="link"` instead of `"button"` and provide a descriptive `accessibilityLabel` for any `Pressable` opening an external URL.
