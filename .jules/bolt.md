## 2026-04-02 - Optimize Dashboard Stats Endpoint
**Learning:** Sequential database queries inside summary endpoints can cause async waterfalls, limiting throughput and increasing latency.
**Action:** Use Promise.all() to fetch independent datasets concurrently.
