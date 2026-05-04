## 2026-05-04 - Optimize Memory Usage with DB count()
**Learning:** Using `select().from(table)` and checking `.length` loads the entire query result into application memory, creating a significant memory bottleneck as the database grows.
**Action:** Always use Drizzle ORM's `count()` aggregation function directly in the query (e.g., `db.select({ value: count() })`) when only needing row counts.
