## 2026-06-24 - Database Aggregation Anti-pattern
**Learning:** The application uses an anti-pattern where it fetches entire datasets into application memory and uses array `.length` to get counts (e.g. `getMemberCount`, `getUnreadCount`, `getTicketCount`), causing O(N) memory allocation and excess database bandwidth.
**Action:** Always use Drizzle ORM's native `count()` aggregation function in the query to push count logic to the database and retrieve a single integer scalar, making the operation O(1) in memory usage.
