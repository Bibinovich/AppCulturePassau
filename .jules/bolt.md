## 2024-05-24 - Database Aggregation Optimization
**Learning:** Loading all rows into memory to check their `.length` is a memory-intensive anti-pattern for counting records in Drizzle.
**Action:** Always use Drizzle's native `count()` aggregation function (`db.select({ value: count() })`) when fetching counts (e.g., active memberships, unread notifications) to optimize memory and database execution.
