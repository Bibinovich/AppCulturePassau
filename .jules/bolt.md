## 2026-07-05 - Database Count Queries Optimization
**Learning:** Using `count()` aggregation directly in Drizzle ORM avoids loading huge sets of rows into application memory when we just need the length, lowering RAM usage and response times as the dataset scales.
**Action:** Whenever a method needs a count of items in the database, use `db.select({ value: count() })` instead of fetching all records and checking the array's `.length`.
