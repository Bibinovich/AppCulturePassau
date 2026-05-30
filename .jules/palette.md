## 2026-05-30 - Adding accessibility to icon-only links in React Native Web
**Learning:** Icon-only external hyperlinks in React Native Web require both `accessibilityRole="link"` and a descriptive `accessibilityLabel` for screen readers to correctly identify their purpose and function.
**Action:** Always apply `accessibilityRole="link"` and a clear `accessibilityLabel` when using `<Pressable>` components as icon-only external links.
