## 2026-06-29 - Drizzle count() aggregation vs array length
**Learning:** Fetching all records just to read `.length` in Drizzle ORM causes significant memory overhead and slow DB execution as tables grow.
**Action:** Always use Drizzle's `count()` aggregation function directly in the query (e.g., `db.select({ value: count() })`) instead of fetching all records, but remember to rename local variables like `count` to avoid shadowing.
