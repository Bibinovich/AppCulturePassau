
## 2024-05-24 - Optimize Drizzle ORM count queries
**Learning:** Using `db.select().from(table)` to fetch the entire array just to check `.length` for counting rows causes significant memory bloat and slow database performance, especially on large tables like `memberships` or `tickets`.
**Action:** Always import `count` from `drizzle-orm` and use `db.select({ value: count() })` to run native SQL COUNT aggregations directly on the database side instead of pulling all records into application memory.
