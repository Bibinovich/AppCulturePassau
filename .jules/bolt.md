## 2024-05-22 - Optimizing Drizzle Counts
**Learning:** Fetching all records and checking `.length` on high-volume tables (like `memberships`, `notifications`, `tickets`) consumes unnecessary application memory and database bandwidth.
**Action:** Always use Drizzle's `count()` aggregation function (e.g., `db.select({ value: count() })`) directly in queries that only need the total number of records, instead of fetching full arrays.
