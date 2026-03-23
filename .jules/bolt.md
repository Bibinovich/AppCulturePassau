## 2024-05-24 - Dashboard Stats Optimization
**Learning:** In high-traffic summary/dashboard routes, fetching all records (e.g., tickets, users, perks) into application memory to compute counts and totals causes significant memory allocation and CPU overhead, especially as the data scales.
**Action:** Shift data aggregation logic (e.g., calculating totals, counts, or grouped statistics) from the application server memory to the database layer using specialized storage methods and SQL aggregations (`COUNT`, `SUM`). This significantly reduces memory footprint and processing time.
