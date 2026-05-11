## 2024-05-11 - Social Links Accessibility
**Learning:** Icon-only social link buttons are implemented across the app without screen reader accessibility. They use standard `Pressable` with `<Ionicons>` and link externally, meaning screen readers only announce them as generic buttons without providing the destination or purpose.
**Action:** Always add `accessibilityRole="link"` and descriptive `accessibilityLabel` (e.g., "Visit our [Platform] page") to icon-only buttons that open external URLs.
