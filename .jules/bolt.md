## 2025-06-05 - Optimize Drizzle Counts
**Learning:** The codebase fetches all rows into memory and uses `.length` to count records (e.g., `getMemberCount`), which causes severe memory bloat and database load on large tables.
**Action:** Use Drizzle's `count()` aggregation function directly in the query (`await db.select({ value: count() })`) to push the computation to the database and minimize data transfer.
