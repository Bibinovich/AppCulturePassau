## 2026-06-26 - Optimize Database Counts
**Learning:** When fetching counts in Drizzle ORM, using `count()` aggregation directly is much more efficient than fetching all records and checking the array `.length`, reducing memory usage and optimizing database execution. Also need to be careful of shadowing local variables named `count`.
**Action:** Use `count()` aggregation for database count queries instead of array lengths.
