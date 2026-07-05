## 2025-02-18 - Hardcoded Fallback Credentials
**Vulnerability:** A hardcoded fallback password ("admin123") was used when checking the admin password, in addition to a redeclaration error (`const adminPassword`).
**Learning:** Fallback strings for sensitive environment variables can result in hardcoded credentials remaining in source code.
**Prevention:** Avoid fallback defaults for sensitive credentials. Fail fast and explicitly (like the pre-existing error check) when variables are missing.
