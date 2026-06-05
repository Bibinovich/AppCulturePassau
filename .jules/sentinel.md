## 2025-06-05 - Hardcoded Fallback Login
**Vulnerability:** A hardcoded admin password fallback exists in the `POST /api/dashboard/login` route. If `ADMIN_USER_PASSWORD` is falsy or missing, it defaults to `"admin123"`, allowing a potential attacker to log in as admin with default credentials.
**Learning:** Hardcoded fallbacks on sensitive variables create a significant backdoor in production environments if not securely initialized. Environment variables for security must never fallback to a predictable/static default.
**Prevention:** Remove predictable default values for environment variables used for authentication. Always throw an error or abort if a critical credential environment variable is missing.
