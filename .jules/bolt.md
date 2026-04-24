## 2026-04-24 - Optimize count queries in DatabaseStorage
**Learning:** Evaluating `.length` on full result sets instead of using Drizzle ORM's `count()` aggregation causes unnecessary database load and memory usage.
**Action:** Use Drizzle's `count()` function in the query to offload the aggregation to the database.
