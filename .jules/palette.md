
## 2024-10-24 - Accessible Filter Chips
**Learning:** Custom UI filter chips built with `Pressable` often rely on visual cues (like color changes or outlines) to indicate their selected state. This leaves screen reader users unaware of which filter is currently active.
**Action:** Always provide `accessibilityRole="button"` and explicitly set `accessibilityState={{ selected: isActive }}` on custom filter chips. Including the result count in the `accessibilityLabel` (e.g. "Filter by Events, 5 results") provides even better context.
