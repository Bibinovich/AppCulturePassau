## 2025-04-03 - Hardcoded Admin Fallback Removal
**Vulnerability:** A hardcoded admin password fallback (`"admin123"`) was present in `server/routes.ts` for the dashboard login endpoint.
**Learning:** Hardcoded secrets and default passwords in source code create a high-risk vector for unauthorized access, especially when environment variables fail to load. In this codebase, the `ADMIN_USER_PASSWORD` was strictly required but bypassed by the `|| "admin123"` fallback.
**Prevention:** Never provide fallback defaults for administrative passwords in source code. Rely entirely on secure configuration (environment variables) and fail securely (e.g., throwing an error or denying access) if the configuration is missing.
