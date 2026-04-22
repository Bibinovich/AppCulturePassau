## 2024-04-22 - Optimizing count queries in Drizzle ORM
**Learning:** Found multiple places in `server/storage.ts` where we are using `.length` to count records. This retrieves all the rows from the database just to calculate the total length, which requires significant memory and is an inefficient query.
**Action:** Use Drizzle's `count()` aggregation function directly in the query (e.g., `const [res] = await db.select({ value: count() })...; return res.value;`) instead of fetching all records and checking the array `.length`, to reduce memory usage and optimize database execution.
