## 2026-06-08 - Drizzle ORM Array Length vs Count Aggregation
**Learning:** Fetching all records and checking array `.length` for counts (e.g., in `getTicketCount`, `getUnreadCount`, `getMemberCount`) causes O(n) memory consumption and unnecessary network overhead because the entire row data is transferred just to calculate the count.
**Action:** Always use Drizzle's native `count()` aggregation function directly in the database query (e.g., `await db.select({ value: count() }).from(table)`) to keep memory usage at O(1) and improve query performance.
