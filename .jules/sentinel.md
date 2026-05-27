## 2024-05-27 - Dual-use Environment Variable Pattern
**Vulnerability:** Insecure fallback credentials ("admin123") were used in route handlers.
**Learning:** The `ADMIN_USER_PASSWORD` environment variable is used for both seeding the 'superadmin' account in the database and validating the 'admin' user in route handlers directly. The fallback block itself is legitimate, but the hardcoded fallback value was insecure.
**Prevention:** When removing insecure fallbacks, ensure the primary environment-variable-based logic is preserved, as deleting the entire block breaks the login flow.
