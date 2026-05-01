## 2024-05-24 - Database Aggregation Anti-Pattern
**Learning:** Found instances where fetching all records using `db.select().from(table)` just to return `.length` is used for counting records (e.g., `getMemberCount`, `getUnreadCount`, `getTicketCount`). This consumes unnecessary memory and network bandwidth.
**Action:** Always use Drizzle's `count()` aggregation function directly in the database query `db.select({ value: count() }).from(table)...` to push the computation to the database.
