## 2024-06-11 - Adding ARIA Roles to Icon-only Buttons
**Learning:** Icon-only buttons using `Pressable` in React Native Web may not be announced correctly by screen readers unless given explicit `accessibilityRole="button"` and `accessibilityLabel="..."`.
**Action:** Always verify `accessibilityRole` and `accessibilityLabel` are applied to interactive `Pressable` components that do not contain visible text descriptors.
