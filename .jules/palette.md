## 2026-04-30 - Added accessibilityRole to SocialLinksBar
**Learning:** In React Native Web, icon-only link buttons should use accessibilityRole="link" instead of "button" to communicate properly with screen readers that it behaves like an external hyperlink.
**Action:** Applied accessibilityRole="link" and a descriptive accessibilityLabel to external linking icons in SocialLinksBar component.
