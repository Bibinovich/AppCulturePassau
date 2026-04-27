## 2024-05-18 - Replacing in-memory count arrays with Drizzle ORM count()
**Learning:** Found a major performance anti-pattern in `server/storage.ts` where counts were calculated by fetching full records into memory and reading `.length`. Drizzle ORM provides a `count()` aggregation function to perform this efficiently at the database level.
**Action:** Use `db.select({ value: count() })` instead of fetching full arrays for aggregations to prevent large memory consumption and slow database I/O for large tables.
