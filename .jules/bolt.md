## 2024-05-24 - Async Waterfall Optimization in Dashboard Stats
**Learning:** Found an async waterfall in the `/api/dashboard/stats` endpoint where multiple independent database queries (`getAllTickets`, `getAllUsers`, `getAllPerks`) were executing sequentially, blocking each other and slowing down response time.
**Action:** Use `Promise.all()` to fetch independent data sources concurrently in summary/dashboard routes to significantly reduce total execution time by running queries in parallel.
