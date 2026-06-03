## 2024-06-03 - N+1 Memory Issue with Array Length Counts
**Learning:** Found an anti-pattern where counts were being calculated by fetching all records and checking `result.length` (e.g., `getMemberCount`, `getUnreadCount`, `getTicketCount`). This loads complete datasets into application memory just to determine the count, scaling poorly and causing slower database execution.
**Action:** Always use Drizzle ORM's native `count()` aggregation function directly within the database query (`db.select({ value: count() })`) for any count metrics to ensure O(1) memory usage and optimized DB I/O.
