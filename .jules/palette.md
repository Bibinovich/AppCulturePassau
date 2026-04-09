## 2024-04-09 - Accessible Icon Buttons
**Learning:** Icon-only `Pressable` components in this React Native app often lack `accessibilityLabel` and `accessibilityRole`, making them invisible or confusing to screen reader users.
**Action:** Always add `accessibilityLabel` (describing the action, e.g., "Search") and `accessibilityRole="button"` to any `Pressable` that only contains icons and no visible text.
