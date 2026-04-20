
## 2024-05-18 - Optimize aggregate count queries
**Learning:** Using `.length` on `db.select()` queries is an anti-pattern as it pulls down all matched rows into application memory, scaling O(N).
**Action:** Use Drizzle's `count()` aggregate function in queries (e.g. `await db.select({ value: count() }).from(table)`) to push computation to the database and retrieve a single number, avoiding heavy allocations and network transfer.
