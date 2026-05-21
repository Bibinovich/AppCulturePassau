## 2024-05-24 - Accessibility Role for External Links
**Learning:** In React Native Web, icon-only buttons that act as external hyperlinks (using Linking.openURL) require the accessibilityRole="link" (instead of "button") alongside a descriptive accessibilityLabel so screen readers announce them properly as outbound links.
**Action:** Always apply accessibilityRole="link" and a clear accessibilityLabel to Pressable or TouchableOpacity elements containing only icons when they trigger external URLs.
