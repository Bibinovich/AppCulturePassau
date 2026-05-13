## 2024-05-14 - Optimize database count queries
**Learning:** Fetching all records and checking the array `.length` in Drizzle ORM consumes significant memory for count operations.
**Action:** Use Drizzle's `count()` aggregation function directly in the query (e.g., `db.select({ value: count() })`) to minimize memory usage and optimize database execution.
