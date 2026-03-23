## 2024-05-15 - Icon-only Buttons Missing Accessibility

**Learning:** When using React Native's `Pressable` components as icon-only buttons (like the social platform icons in `SocialLinksBar.tsx`), they lack accessibility features. This causes screen readers to have no context about the button's purpose, making it invisible or confusing for users relying on assistive technologies.

**Action:** Ensure that any icon-only `Pressable` component has an explicit `accessibilityRole="button"` and a descriptive `accessibilityLabel` so that its function is clear.
