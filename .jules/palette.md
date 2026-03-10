## 2024-03-09 - Missing accessibility props on icon-only buttons
**Learning:** Many custom interactive UI elements built with `Pressable` that are visually icon-only buttons are missing `accessibilityRole="button"` and `accessibilityLabel="..."`.
**Action:** When implementing new features or making UX updates involving `Pressable`, systematically add explicit accessibility roles and labels, particularly on icon-only components like `SocialLinksBar`.
