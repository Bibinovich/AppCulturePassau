## 2026-07-07 - Hardcoded Admin Password Fallback
**Vulnerability:** A hardcoded fallback password ('admin123') was present in the /api/dashboard/login endpoint logic, overriding the environment variable if unset, and there was a redeclaration error.
**Learning:** Insecure fallbacks for critical secrets (like admin credentials) can bypass environment-based configuration, leading to severe auth bypass if the fallback is known/guessable.
**Prevention:** Never use OR (||) fallback values for secrets/passwords in production route handlers. Always fail securely by returning a 500 configuration error if a required secret is missing.
