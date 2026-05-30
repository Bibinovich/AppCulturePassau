## 2024-05-18 - Avoid fetching full rows for counts
**Learning:** Using db.select().from(table) and returning .length is a common anti-pattern that fetches the entire result set into memory, severely impacting memory and database I/O, especially as user data scales.
**Action:** Always use Drizzle`s count() aggregation (e.g., db.select({ value: count() })) when only the total number of records is needed, avoiding unnecessary data transfer and object instantiation.
