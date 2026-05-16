## 2024-05-20 - Accessible Icon-Only Hyperlinks
**Learning:** When creating icon-only buttons in React Native that act as external links (e.g., via `Linking.openURL`), standard `accessibilityRole="button"` is incorrect and unhelpful. Screen readers need descriptive labels.
**Action:** Explicitly set `accessibilityRole="link"` and provide a clear `accessibilityLabel` (e.g., the platform name) on the `<Pressable>` component for external URLs.
