## 2024-04-17 - Added accessibility to icon-only links
**Learning:** Screen readers cannot infer the purpose of icon-only links, like social media buttons, without an explicit accessibility label.
**Action:** When adding icon-only buttons or links, always add `accessibilityRole` (like `"link"` for external URLs) and a descriptive `accessibilityLabel`.
