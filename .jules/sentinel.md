## 2024-05-24 - Hardcoded Admin Fallback Bypass
**Vulnerability:** A hardcoded fallback mechanism for admin login bypassed database authentication, allowing access via a conditional check.
**Learning:** The super admin account ('superadmin') is seeded into the database using the ADMIN_USER_PASSWORD environment variable. The system should always rely on validating against this database record instead of using hardcoded fallbacks.
**Prevention:** Remove all conditional authentication logic that circumvents standard database lookup and password verification.
