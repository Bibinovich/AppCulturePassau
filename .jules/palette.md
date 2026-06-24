## 2026-06-24 - External Link Roles for Icon Buttons
**Learning:** In React Native Web, icon-only buttons that open external URLs (using Linking.openURL) are often read as unlabelled buttons by screen readers, failing to communicate both their purpose and behavior.
**Action:** Always apply accessibilityRole="link" instead of "button" to such elements, and provide a descriptive accessibilityLabel like "Visit our X page" to clearly indicate the destination and action.
