## 2024-05-23 - Optimize memory usage on aggregate count queries
**Learning:** Counting records by executing `.select().from(table)` and checking `result.length` fetches all matched records into Node.js memory. This causes O(N) database I/O, network overhead, and garbage collection pressure, severely impacting performance for tables that scale like tickets or notifications.
**Action:** Use Drizzle ORM`s `count()` aggregate function in queries (`.select({ value: count() })`) instead of loading entire object arrays, resolving counts directly at the database engine level (O(1) transfer/memory).
