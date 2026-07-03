## 2026-07-03 - Add accessibility props to social links
**Learning:** Icon-only social links are widespread but frequently lack accessible labels and roles, rendering them silent or confusing for screen reader users.
**Action:** Always add `accessibilityRole="button"` and a descriptive `accessibilityLabel` (e.g., "Visit [Platform] profile") to `Pressable` components that only contain icons, ensuring they are understandable to assistive technologies.
