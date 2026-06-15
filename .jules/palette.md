## 2024-06-15 - Complex Component Accessibility Labeling
**Learning:** React Native components displaying dynamic state and counts (like FilterChip) require composite accessibility labels and explicit states to be properly announced by screen readers, because visual structures alone are insufficient.
**Action:** Always combine descriptive text with badge counts into a single `accessibilityLabel` and explicitly set `accessibilityState` for elements like chips or complex toggles.
