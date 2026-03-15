## 2024-05-20 - [Hardcoded Admin Password Fallback]
**Vulnerability:** A hardcoded password fallback ("admin123") was present in the `/api/dashboard/login` endpoint if `ADMIN_USER_PASSWORD` wasn't set.
**Learning:** Development convenience fallbacks can easily slip into production code, bypassing intended security configurations (in this case, relying entirely on environment variables). Duplicate code and loose returns in auth routes also increase the risk of unexpected behavior.
**Prevention:** Strictly enforce environment variable requirements without providing hardcoded default fallbacks. Audit authentication routes for clean control flow and explicit returns.
