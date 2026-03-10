## 2024-03-09 - Hardcoded Admin Auth Bypass
**Vulnerability:** A hardcoded `admin123` password bypass allowed login to the `/api/dashboard/login` route.
**Learning:** Hardcoded credentials combined with duplicate constant variable declarations override environmental configurations and bypass secure database lookups.
**Prevention:** Ensure proper linter configurations catch duplicate variable redeclarations, and strictly avoid placing static fallback credentials directly within authentication logic.
