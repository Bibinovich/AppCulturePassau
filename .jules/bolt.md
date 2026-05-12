## 2025-02-28 - Optimize `.length` to `count()` for Database Queries
**Learning:** Found multiple instances where `.length` was used to calculate the length of queried tables instead of directly using `count()`. This means all matching records are fetched into memory, which scales linearly with data. A significant bottleneck.
**Action:** Always prefer executing aggregations natively in SQL (e.g. `count()`) via the ORM to minimize database I/O and server memory footprint for operations that only require the number of matching records.
