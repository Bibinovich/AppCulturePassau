## 2026-04-23 - Optimize count queries in storage layer
**Learning:** Using `const [res] = await db.select({ value: count() })...` instead of fetching all records and checking `.length` avoids pulling full datasets into memory when we only need counts.
**Action:** Always use SQL-level aggregation functions like `count()` directly in the query to reduce memory usage and optimize database execution.
