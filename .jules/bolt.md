## 2024-05-02 - Use count() aggregation instead of fetching entire arrays in Drizzle ORM
**Learning:** Fetching all records and checking `.length` is a significant memory and DB bottleneck for count queries. Drizzle's `count()` function should be used to aggregate and return just the number.
**Action:** Always use `const [res] = await db.select({ value: count() })...; return res.value;` instead of `const res = await db.select()...; return res.length;` when counting rows.
