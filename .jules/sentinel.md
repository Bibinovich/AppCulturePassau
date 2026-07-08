## 2026-07-08 - Remove Hardcoded Admin Credentials Fallback
**Vulnerability:** A hardcoded fallback password ('admin123') was provided for the superadmin account if the environment variable was not set, allowing easy bypass.
**Learning:** Relying on '|| "default_password"' for sensitive credentials creates a critical vulnerability if the environment configuration is accidentally missing or failing. This was discovered alongside a duplicate variable declaration.
**Prevention:** Strictly require and validate the presence of sensitive environment variables on startup or at the route level, and fail securely (e.g., return 500 Server configuration error) rather than falling back to guessable defaults.
