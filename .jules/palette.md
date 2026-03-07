## 2025-03-07 - Icon-only Pressables lack screen reader support
**Learning:** Found that key top-bar interactive elements (Search, Saved, Notifications) use `Pressable` with only an icon inside. This means screen readers will not announce anything useful when focusing on them.
**Action:** Always verify icon-only buttons (`Pressable` or similar) include `accessibilityRole="button"` and a descriptive `accessibilityLabel` so visually impaired users know what the button does.
