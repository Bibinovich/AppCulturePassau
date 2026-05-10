## 2024-05-18 - Optimized Count Queries
**Learning:** Drizzle ORM array retrieval with `.length` (like `db.select().from(table).where(...).length`) is extremely inefficient for large datasets. It loads all matching rows into memory just to count them.
**Action:** When counting records, use Drizzle's `count()` aggregation function directly (e.g., `db.select({ value: count() }).from(table).where(...)`) to let the database handle the calculation, reducing memory usage and I/O.
