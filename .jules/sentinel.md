## 2025-05-18 - Hardcoded Admin Fallback Bypass
**Vulnerability:** The /api/dashboard/login endpoint contained a hardcoded fallback (`username === "admin" && password === "admin123"` via an OR fallback on the env var) that allowed bypassing database authentication entirely.
**Learning:** Hardcoded fallbacks intended as developer conveniences or failsafes often leak into production code, creating a severe authentication bypass vector.
**Prevention:** Ensure admin authentication always relies exclusively on securely validating against database records (e.g. comparing bcrypt hashes) and never use hardcoded or fallback credentials in authentication logic.
