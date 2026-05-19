## 2024-05-19 - Use Drizzle count() aggregation function instead of array .length
**Learning:** Fetching all records and checking `.length` to determine counts leads to unnecessary memory overhead and database I/O, especially as user data scales.
**Action:** When fetching counts in Drizzle ORM, use Drizzle's `count()` aggregation function directly in the query (e.g., `const [res] = await db.select({ value: count() })...; return res.value;`) to optimize execution.
