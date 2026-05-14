## 2024-05-24 - Database Aggregation optimization
**Learning:** Using .length on db.select().from() causes Drizzle ORM to fetch all records into memory, which severely degrades performance on large datasets.
**Action:** Always use Drizzle's count() aggregation (e.g. db.select({ value: count() })) directly in queries instead of evaluating array length.
