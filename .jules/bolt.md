## 2024-05-30 - Batch Processing for Background Tasks
**Learning:** Processing large datasets sequentially in asynchronous loops (like `backfillQRCodes` in `server/storage.ts`) is a significant bottleneck. However, wrapping the entire array in a single `Promise.all()` can exhaust the database connection pool or overload memory.
**Action:** When implementing concurrency for background tasks or data backfills, always use a chunked concurrency pattern (e.g., batching 20 items at a time and using `Promise.all` on each batch). This maximizes throughput while keeping resource usage safe.
