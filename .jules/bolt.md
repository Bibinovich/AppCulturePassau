## 2026-06-25 - Optimize Database Count Operations
**Learning:** In Drizzle ORM, using `count()` aggregation minimizes database I/O and memory overhead for large tables compared to fetching all records and checking array lengths.
**Action:** Use Drizzle's `count()` function directly in aggregate queries, but make sure to rename any local variables named `count` to avoid shadowing the imported function.
