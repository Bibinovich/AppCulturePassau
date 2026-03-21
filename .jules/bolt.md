## 2026-03-21 - Optimizing Database Seeding Logic
**Learning:** Sequential await loops for inserting related entities (like profiles and CPIDs) create N+1 query patterns that add significant I/O overhead.
**Action:** Use Promise.all() to parallelize independent database insertions and external service calls when batch processing data.
