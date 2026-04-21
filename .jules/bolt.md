## 2024-05-24 - Database Counting Optimization
**Learning:** Using `array.length` on full Drizzle `select().from()` queries in `server/storage.ts` causes massive memory bloat and N+1 query patterns for basic counts like members, tickets, and notifications. Drizzle supports aggregation functions like `count()` that resolve this efficiently on the DB side without loading all records into Node.js memory.
**Action:** Always use `db.select({ value: count() })...` when only the record count is needed in ORM queries to maintain O(1) application memory usage instead of O(N).
