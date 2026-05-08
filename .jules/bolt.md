## 2024-05-18 - Optimized count queries in Drizzle
**Learning:** Using `count()` aggregation directly in the query is more efficient and reduces memory usage compared to fetching all records and checking `.length`.
**Action:** Always use `count()` when getting counts from Drizzle.
