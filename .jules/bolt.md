## 2024-05-24 - Async Waterfall in Dashboard Stats
**Learning:** Independent queries (like fetching tickets, users, and perks) were being sequentially awaited in the `/api/dashboard/stats` route, creating an async waterfall and unnecessarily increasing response time.
**Action:** Group independent data-fetching operations using `Promise.all()` to execute them concurrently, especially in aggregation endpoints like dashboards.
