## 2026-05-24 - Insecure Admin Password Fallback
**Vulnerability:** A hardcoded credential fallback ("admin123") was present in the admin login endpoint along with a duplicate variable declaration.
**Learning:** The conditional block `if (username === "admin" && password === adminPassword)` is the primary legitimate authentication mechanism using the `ADMIN_USER_PASSWORD` environment variable. Deleting the entire block instead of just the fallback string breaks the login flow.
**Prevention:** Always target only the insecure fallback string or redundant variable declarations when fixing hardcoded credentials, leaving the environment-variable-based legitimate mechanism intact.
