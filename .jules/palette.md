## 2024-06-14 - Accessible External Links in React Native
**Learning:** Icon-only external links implemented via `Pressable` and `Linking.openURL` lack inherent semantic meaning and are often misidentified or ignored by screen readers.
**Action:** Always apply `accessibilityRole="link"` (instead of "button") and a descriptive `accessibilityLabel` to these components to ensure they are announced correctly as links.
