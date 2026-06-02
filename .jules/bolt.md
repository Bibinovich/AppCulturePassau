## 2026-06-02 - Drizzle count() aggregation vs Array.length

**Learning:** Fetching all records from Drizzle just to calculate `.length` causes significant memory overhead and slow DB execution as tables grow.
**Action:** Always use `db.select({ value: count() })` in count queries to shift the aggregation work directly to the database.
