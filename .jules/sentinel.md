## 2026-05-02 - Hardcoded Admin Fallback Removed
**Vulnerability:** Found an insecure hardcoded fallback authentication mechanism and redundant redeclarations for admin login.
**Learning:** Relying on conditional hardcoded credentials bypasses proper DB-backed authentication and can lead to accidental redeclaration errors and security leaks.
**Prevention:** Always rely on proper environment variables to seed the database and validate against DB records without hardcoded fallbacks.
