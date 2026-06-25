## 2026-06-25 - Hardcoded Admin Password Fallback Removed
**Vulnerability:** A hardcoded password fallback ("admin123") was present in `/api/dashboard/login` and could bypass authentication if the environment variable was not set properly or was redefined.
**Learning:** Hardcoded secrets should not be used as fallbacks for environment variables.
**Prevention:** Remove fallback logic and ensure the application errors securely when critical environment variables are missing.
