## 2024-05-16 - Drizzle ORM Count Aggregation
**Learning:** Fetching all records and checking the array `.length` to count items in `server/storage.ts` is inefficient, leading to high memory usage and unoptimized DB execution.
**Action:** Use Drizzle's `count()` aggregation function directly in the query to reduce memory usage and optimize database execution.
