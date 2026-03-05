## 2025-03-05 - Label Icon-Only Buttons for Screen Readers
**Learning:** Icon-only links and buttons using `Pressable` in React Native (e.g., `SocialLinksBar`) are invisible to screen readers without explicit ARIA equivalents.
**Action:** Always provide `accessibilityRole` and `accessibilityLabel` for interactive components that lack descriptive text.
