## 2026-04-11 - Prevent async waterfalls in backend routes
**Learning:** Sequential await calls in endpoints like `/api/dashboard/stats` that fetch independent data (tickets, users, perks) create an async waterfall, increasing total latency.
**Action:** Always use `Promise.all()` to run independent data-fetching operations concurrently to minimize route response times.
