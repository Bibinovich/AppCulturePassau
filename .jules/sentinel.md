## 2024-05-12 - Hardcoded Admin Login Fallback
**Vulnerability:** A hardcoded admin login fallback existed that allowed bypassing the secure database login if the username was "admin" and the password matched the environment variable or a default fallback "admin123". Additionally, duplicate redundant checks on the database users existed.
**Learning:** Fallback login mechanisms using hardcoded credentials or simple environment variable checks pose a critical security risk and can easily bypass primary secure authentication.
**Prevention:** Admin authentication should exclusively rely on secure database queries validating against securely seeded admin user records, with no conditional hardcoded fallback paths.
