## 2024-05-29 - Remove hardcoded admin password fallback
**Vulnerability:** The /api/dashboard/login route included a hardcoded fallback "admin123" for the admin user password, overriding the secure environment variable configuration.
**Learning:** Hardcoded credentials can easily bypass environment-based configuration checks if not carefully reviewed, especially when variable shadowing or redeclaration is present.
**Prevention:** Always rely strictly on environment variables or securely managed secrets for administrative authentication. Remove fallback default credentials in production codebases.
