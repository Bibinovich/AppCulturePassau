## 2024-05-23 - Database Count Optimization
**Learning:** Fetching all records just to get their `.length` causes significant memory overhead and slow database performance, especially for counts like `getMemberCount`, `getUnreadCount`, and `getTicketCount` which scale with users.
**Action:** Always use Drizzle ORM's `count()` aggregation function directly in the database query (e.g., `await db.select({ value: count() })...`) instead of checking array `.length` in application memory.
