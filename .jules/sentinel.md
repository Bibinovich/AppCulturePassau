## 2024-06-28 - Hardcoded Admin Password Fallback Removed
**Vulnerability:** A hardcoded admin password fallback (`"admin123"`) was present in the `/api/dashboard/login` endpoint, alongside a redeclared `adminPassword` variable.
**Learning:** Hardcoded secrets in code are a severe risk, even if intended as fallbacks or local dev conveniences. It overrides secure environment-based configurations.
**Prevention:** Always rely strictly on secure environment variables for sensitive credentials. Enforce strict linting to catch variable redeclarations which can accidentally introduce these fallbacks.
