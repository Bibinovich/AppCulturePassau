## 2024-06-23 - Removed Hardcoded Admin Secret Fallback
**Vulnerability:** A hardcoded admin password ("admin123") fallback was present in the authentication route (`server/routes.ts`), allowing potential authorization bypass if the environment variable was somehow not evaluated correctly in that specific scope (even though there was a prior check).
**Learning:** Redundant variable declarations with insecure fallbacks can accidentally re-introduce hardcoded secrets right before authentication checks, especially when attempting to provide "failsafes" that actually weaken security.
**Prevention:** Strictly rely on environment variables for sensitive secrets and ensure the application errors out early if they are missing, rather than providing insecure fallback strings.
