## 2024-04-15 - Concurrent Queries with Promise.all
**Learning:** Sequential `await` statements for independent queries in backend endpoints create async waterfalls, unnecessarily increasing response time.
**Action:** When an endpoint aggregates multiple independent data sources (like `/api/dashboard/stats`), use `Promise.all()` to execute the storage queries concurrently.
