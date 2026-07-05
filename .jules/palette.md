## 2026-07-05 - Missing Accessibility Props on Icon-Only Buttons
**Learning:** Discovered a pervasive pattern across the app where icon-only `Pressable` components (like nav actions or share/save buttons) lack `accessibilityRole="button"` and `accessibilityLabel`, severely limiting screen reader usability.
**Action:** Always verify that standalone icon buttons have explicit accessibility labels and roles to provide context to assistive technologies.
