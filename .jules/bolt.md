## 2026-06-06 - Drizzle Count Aggregation Anti-pattern
**Learning:** The codebase previously fetched all records into memory just to calculate counts (e.g., using `result.length`), which causes unnecessary database I/O and memory bloat.
**Action:** Always use Drizzle ORM's native `count()` aggregation (e.g., `db.select({ value: count() })`) to calculate database row counts efficiently.
