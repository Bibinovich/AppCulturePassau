## 2026-05-28 - Accessibility for Icon-only External Links
**Learning:** Social media icon buttons linking externally lacked context for screen readers. Using just `button` is incorrect; they need explicit `accessibilityRole="link"`.
**Action:** Always apply `accessibilityRole="link"` and a descriptive `accessibilityLabel` (e.g., "Visit our [platform] page") to icon-only components using `Linking.openURL`.
