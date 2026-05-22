## 2024-05-22 - Accessibility Roles for External Links
**Learning:** Icon-only buttons that navigate to external URLs (e.g., social links, website links using Linking.openURL) in React Native Web lack context for screen readers if missing accessibility labels and roles. Screen readers need to know these act as links.
**Action:** Always apply `accessibilityRole="link"` and a descriptive `accessibilityLabel` (e.g., "Visit our Instagram page") to `<Pressable>` or `<TouchableOpacity>` elements acting as external hyperlinks.
