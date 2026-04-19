## 2024-05-15 - Optimize count queries with Drizzle `count()`
**Learning:** Using `count()` aggregation function directly within a Drizzle query prevents fetching the entire array of matched rows just to check `.length`. This dramatically reduces memory footprint and optimizes database execution for tables with large record volumes like `memberships`, `notifications` and `tickets`.
**Action:** When determining the size of records that match specific conditions, use `count()` along with `.select({ value: count() })` rather than fetching all rows and running `.length` in application memory.
