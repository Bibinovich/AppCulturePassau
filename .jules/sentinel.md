## 2024-06-15 - Hardcoded Admin Fallback Removed
**Vulnerability:** A fallback hardcoded password ("admin123") was present in the login endpoint for an admin account.
**Learning:** Developer environments might use fallback credentials that can leak into production if not strictly validated against environment variables. Using a logical OR (`|| "admin123"`) with an environment variable creates a direct hardcoded secret exposure.
**Prevention:** Strict adherence to environment-variable-only authentication for super admins, completely rejecting the request if the variable is missing rather than providing an insecure fallback.
