
## 2024-05-18 - Accessibility properties for custom interactive elements
**Learning:** When building custom interactive UI elements like filter chips or pills using the `Pressable` component in React Native, it is important to explicitly provide `accessibilityRole="button"` and `accessibilityState={{ selected: boolean }}`. This ensures that screen readers can properly announce their role and active status, significantly improving the accessibility of the application.
**Action:** Always add `accessibilityRole`, `accessibilityState`, and `accessibilityLabel` to `Pressable` components acting as buttons or toggles to ensure a robust and accessible user experience for screen reader users.
