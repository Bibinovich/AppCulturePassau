## 2025-05-22 - Fix hardcoded admin password fallback
**Vulnerability:** A fallback condition allowed `adminPassword` to be defined as `"admin123"` if the `ADMIN_USER_PASSWORD` env variable was not set, bypassing security.
**Learning:** Hardcoded default passwords should never be used as fallbacks for secure variables, especially for admin-level access. Even if environmental checks exist, conflicting or duplicate declarations can undermine them.
**Prevention:** Strictly rely on environment variables and fail fast if they are missing. Avoid variable re-declaration or generic fallback values like `"admin123"`.
