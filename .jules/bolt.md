## 2024-05-24 - Async Waterfall Optimization in /api/dashboard/stats
**Learning:** Sequential `await` calls for independent database queries create an async waterfall that slows down response times, especially when querying large datasets.
**Action:** Use `Promise.all` to fetch independent data sources concurrently, which significantly reduces total response time and prevents blocking on each query.
