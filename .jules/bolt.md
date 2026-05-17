## 2025-02-18 - Optimized Memory Overhead with Drizzle `count()`

**Learning:** When retrieving aggregate statistics using Drizzle ORM in high-traffic endpoints (such as `getMemberCount`, `getUnreadCount`, and `getTicketCount`), fetching all related records into memory just to read `.length` is a significant architectural bottleneck that wastes application memory and database bandwidth.
**Action:** Instead of fetching records, use Drizzle's aggregate `count()` function inside a database query directly (`db.select({ value: count() })...`), which allows Postgres to do the aggregation efficiently before sending results.
