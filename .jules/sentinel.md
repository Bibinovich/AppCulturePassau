## 2024-05-28 - Hardcoded Admin Password Fallback
**Vulnerability:** Redundant redeclaration of `adminPassword` with a hardcoded fallback (`"admin123"`) in `/api/dashboard/login`.
**Learning:** Using a hardcoded fallback string for sensitive environment variables can completely bypass intended security if the initial check is modified or fails. The initial `adminPassword` declaration correctly validated the environment variable, but the redeclaration bypassed it.
**Prevention:** Avoid redundant variable declarations, and never use hardcoded secrets as fallbacks for missing environment variables.
