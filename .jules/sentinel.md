## 2025-04-10 - Hardcoded Secrets and Fallbacks

**Vulnerability:** A hardcoded authentication check for `"admin"` mapped to a fallback password (`"admin123"`) alongside the secure database check.
**Learning:** When removing hardcoded credentials or insecure authentication checks, it is crucial to eliminate both the insecure variable declaration/fallback and the conditional logic that applies it, otherwise a compilation error or ReferenceError may result and the fallback could be kept in inadvertently.
**Prevention:** Always follow the full flow of authentication logic. If replacing an environment variable fallback with a robust database check, completely excise the manual equality check logic (e.g., `if (user === "admin" && pass === "admin123")`) rather than simply commenting out or renaming variables.
