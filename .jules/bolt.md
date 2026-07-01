## 2025-02-12 - Drizzle ORM count() instead of fetching array length
**Learning:** Fetching an entire table and checking array `.length` to get counts (e.g. `getUnreadCount`, `getActivePlusMembersCount`, `getTicketCount`) pulls the entire result set into memory causing massive memory overhead as rows scale.
**Action:** Use Drizzle ORM's `count()` aggregation (e.g., `db.select({ value: count() })...`) instead of `.length` on full result sets to push the counting operation down to the database level and return a single scalar value.
