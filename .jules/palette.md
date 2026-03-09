## 2024-03-09 - Accessibility for Custom Pressable Elements
**Learning:** Custom interactive elements like filter chips built with `Pressable` in React Native don't automatically receive button semantics or state announcements for screen readers.
**Action:** Always explicitly provide `accessibilityRole="button"` and `accessibilityState={{ selected: isActive }}` on `Pressable` components used as toggles or chips.
