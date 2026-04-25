
## 2024-05-18 - Drizzle ORM Count Aggregation Optimization
**Learning:** Fetching all records from Drizzle ORM and checking `.length` is a severe memory/performance bottleneck for counting queries in this codebase (e.g., getting member, unread notification, or ticket counts), because it pulls entire datasets into the Node memory just to return a single integer.
**Action:** Always use Drizzle's `count()` aggregation function directly in the query (e.g., `const [res] = await db.select({ value: count() }).from(...)`) instead of `result.length` when only the count is needed, to push the computation to the database and reduce application memory usage and execution time.
