
## 2025-05-23 - Avoid Async Waterfalls in Dashboard Aggregates
**Learning:** The dashboard aggregate endpoint (`/api/dashboard/stats`) was experiencing an async waterfall by resolving `allTickets`, `allUsers`, and `allPerks` sequentially. The backend relies on multiple table scans for dashboard stats.
**Action:** When building aggregate endpoints that combine independent sources, utilize `Promise.all()` to execute storage queries concurrently. This prevents cumulative wait times and improves overall endpoint responsiveness.
