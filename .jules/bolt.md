## 2024-05-24 - Optimizing count queries in Drizzle ORM
**Learning:** Fetching an entire result set using `db.select()...` just to measure its `.length` introduces significant memory overhead and slow queries for large datasets.
**Action:** Always use Drizzle's `count()` aggregation function (e.g., `db.select({ value: count() })...`) to allow the database engine to compute the count efficiently.
