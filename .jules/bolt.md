## 2024-05-24 - Database Aggregation Memory Optimization
**Learning:** Returning `result.length` after fetching all rows with Drizzle ORM loads massive datasets into application memory and causes high network latency.
**Action:** Always use Drizzle's `count()` aggregation function (`await db.select({ value: count() })`) directly in queries instead of fetching full entity arrays just to check sizes.
