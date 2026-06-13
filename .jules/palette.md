## 2026-06-13 - Accessible Filter Chips
**Learning:** Complex components like filter chips need multiple accessibility attributes. Beyond just `accessibilityRole="button"`, they require `accessibilityState={{ selected: isActive }}` to convey their toggle state to screen readers, and a combined `accessibilityLabel` if they display dynamic counts alongside text.
**Action:** Always apply `accessibilityState` to filter or toggle components, and build composite `accessibilityLabels` when components render multiple pieces of information (like text + badge counts).
