## 2024-05-01 - Missing ARIA labels on Icon-only Buttons
**Learning:** Many icon-only buttons (like back buttons or share buttons) using `<Pressable>` with `<Ionicons>` lack `accessibilityLabel` and `accessibilityRole="button"`, making them invisible or unclear to screen readers.
**Action:** Always add `accessibilityLabel` and `accessibilityRole="button"` to icon-only interactive elements to ensure accessibility.
