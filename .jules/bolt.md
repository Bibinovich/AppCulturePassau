## 2026-06-23 - Optimize Database Counts in Drizzle ORM
**Learning:** When calculating counts (like memberships or unread notifications), fetching all records into an array and checking `.length` causes unnecessary database I/O and large memory spikes.
**Action:** Use Drizzle ORM's native `count()` aggregation function (e.g., `db.select({ value: count() })...`) to let the database handle the calculation.
