## 2026-05-29 - Drizzle Count Aggregation
**Learning:** Using `.select().from(table)` and checking `.length` fetches all records into application memory, causing severe performance issues for large datasets.
**Action:** Always use Drizzle's `count()` aggregation function directly in the query (e.g., `db.select({ value: count() })`) instead of fetching all records to minimize database I/O and memory overhead.
