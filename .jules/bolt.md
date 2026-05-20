## 2025-05-20 - Drizzle Count Aggregations
**Learning:** Using `.length` on large datasets retrieved from Drizzle ORM loads unnecessary data into application memory, which can become a bottleneck as the table grows.
**Action:** Always use Drizzle's `count()` aggregation function directly in database queries (e.g., `db.select({ value: count() })`) when only the count is needed, reducing memory usage and optimizing execution.
