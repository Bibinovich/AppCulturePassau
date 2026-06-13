## 2024-11-20 - Optimize database counts with Drizzle
**Learning:** Using `db.select().from(table)` followed by checking `result.length` fetches all matched records into application memory, which becomes a major performance bottleneck for count queries on large tables.
**Action:** Always use Drizzle's `count()` aggregation function (e.g., `db.select({ value: count() }).from(...)`) to perform the counting directly in the database and retrieve a single integer, drastically reducing memory usage and execution time.
