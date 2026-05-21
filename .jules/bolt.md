## 2024-05-15 - Optimize count queries in Drizzle ORM
**Learning:** Using `db.select()...` and returning `result.length` fetches all rows into memory, causing an N+1-like memory scale issue.
**Action:** Use Drizzle's `count()` aggregation function (`db.select({ value: count() })...`) directly in queries returning only counts to minimize DB I/O and memory overhead.
