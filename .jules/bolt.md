## 2024-05-24 - Drizzle Count Aggregation Anti-pattern
**Learning:** Found instances where the codebase fetched full entity records just to return the array `.length` (e.g., `getMemberCount`, `getUnreadCount`). This is an O(N) memory bottleneck for large datasets.
**Action:** Always use Drizzle's `count()` aggregation function (`db.select({ value: count() })`) directly in queries for counts instead of fetching data to client memory.
