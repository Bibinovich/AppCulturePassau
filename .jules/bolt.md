
## 2024-05-24 - Push data aggregations to database
**Learning:** For summary/dashboard views or notification counts, retrieving all rows into application memory solely to determine the length creates a severe memory allocation and execution time bottleneck as rows grow in number.
**Action:** Always shift simple numerical computations like counts or sums from JavaScript arrays down to the Drizzle SQL database layer using `select({ count: sql<number>\`count(*)\`.mapWith(Number) })` whenever only an aggregated value is needed.
