## 2026-05-30 - Dual-use Admin Authentication Pattern
**Vulnerability:** Insecure fallback and redundant declaration for ADMIN_USER_PASSWORD.
**Learning:** The ADMIN_USER_PASSWORD environment variable is uniquely used for both seeding the 'superadmin' account in the database and validating the 'admin' user in route handlers.
**Prevention:** When removing insecure fallbacks like 'admin123', strictly target only the fallback string and preserve the environment-variable-based authentication logic to avoid breaking both use cases.
