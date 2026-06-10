## 2026-06-10 - [Hardcoded Admin Fallback Removal]
**Vulnerability:** Found a hardcoded password "admin123" used as a fallback if ADMIN_USER_PASSWORD isn't found and fixing a variable re-declaration issue.
**Learning:** Hardcoded credentials are a critical security issue and can lead to unauthorized access if environment variables are not correctly set, or missed in deployment.
**Prevention:** Never hardcode credentials. Always rely on correctly set environment variables and robust validation.
