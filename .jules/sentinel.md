## 2025-05-18 - Remove Hardcoded Admin Fallback Logic
**Vulnerability:** A hardcoded admin credential fallback bypassed standard database authentication logic for the admin user.
**Learning:** Admin user authentication should always rely on validating against database records, as the super admin account is seeded into the database using `ADMIN_USER_PASSWORD`.
**Prevention:** Never include conditional authentication fallbacks. Ensure all authentications strictly validate against the database representation of the seeded admin account.
