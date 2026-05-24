## 2024-05-18 - Avoid loading full record sets for counts
**Learning:** Fetching full rows just to get a `.length` from the array in Drizzle ORM leads to severe memory and database I/O bottlenecks as the data scales.
**Action:** Use Drizzle's `count()` aggregation directly in the `select()` statement (e.g., `db.select({ value: count() })`) to push the calculation to the database layer.
