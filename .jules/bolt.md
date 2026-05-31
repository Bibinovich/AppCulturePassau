## 2026-05-31 - Optimize count queries
**Learning:** Using `result.length` on raw results from `db.select().from(...)` fetches all records into memory, which scales poorly and wastes database resources.
**Action:** Always use Drizzle ORM's `count()` aggregation function (e.g., `await db.select({ value: count() })...`) to perform count queries directly in the database.
