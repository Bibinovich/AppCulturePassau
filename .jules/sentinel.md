## 2026-06-24 - Remove Insecure Admin Credential Fallback
**Vulnerability:** Hardcoded admin password fallback ('admin123') and syntax error in dashboard login route.
**Learning:** The ADMIN_USER_PASSWORD environment variable is used for seeding the admin account and validating the admin user in route handlers. When fixing insecure fallbacks, the environment-variable-based authentication logic must be preserved for both, without deleting the entire conditional block. Additionally, fixing re-declarations resolves syntax errors that transpilers might hide.
**Prevention:** Strictly target only the insecure fallback string and redundant variable declarations. Use bun build --no-bundle to verify syntax and find duplicate declarations.
