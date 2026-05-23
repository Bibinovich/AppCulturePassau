## $(date +%Y-%m-%d) - Drizzle ORM count() Optimization
**Learning:** Found an anti-pattern in Drizzle ORM queries where fetching entire datasets into memory just to check `.length` caused unnecessary memory usage and I/O.
**Action:** Always use Drizzle's `count()` aggregation function directly in the query to minimize database I/O and memory overhead, especially for metrics like unread notifications or active members.
