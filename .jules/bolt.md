## 2024-05-24 - Drizzle count() aggregation vs Array.length
**Learning:** To optimize memory usage in Drizzle ORM when only a count of rows is needed, `db.select({ value: count() })` should be used instead of fetching all records and accessing `.length` on the array.
**Action:** Always verify if only the record count is required and use Drizzle's `count()` aggregation function to prevent N+1 memory issues.
