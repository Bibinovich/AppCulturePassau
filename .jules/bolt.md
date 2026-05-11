## 2024-05-24 - Database Memory Optimization for Counts
**Learning:** Fetching all rows in Drizzle ORM just to read the array `.length` (e.g., `getUnreadCount`, `getMemberCount`, `getTicketCount`) incurs massive memory overhead and database I/O, especially as the tables scale.
**Action:** Always use Drizzle's `count()` aggregation function directly within the query via `db.select({ value: count() })` to retrieve a single aggregate integer from the database.
