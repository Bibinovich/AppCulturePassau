## 2026-07-08 - Accessibility labels for icon-only buttons
**Learning:** Icon-only buttons in React Native (`Pressable` without text children) require explicit `accessibilityRole="button"` and `accessibilityLabel` for screen readers to announce them properly and explain their purpose.
**Action:** Always add `accessibilityRole` and `accessibilityLabel` to icon-only `Pressable` and `TouchableOpacity` components across the app.
