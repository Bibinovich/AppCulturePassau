## 2026-05-09 - Use count() in Drizzle ORM
**Learning:** Fetching records and checking length is a performance bottleneck. Use count() directly for aggregations in Drizzle.
**Action:** Use db.select({ value: count() }) for count queries.
