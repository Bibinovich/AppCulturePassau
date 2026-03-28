## 2026-03-28 - [Remove Hardcoded Admin Password Fallback]
**Vulnerability:** A hardcoded admin password fallback ('admin123') existed in the dashboard login endpoint.
**Learning:** Hardcoded credentials even as fallbacks undermine administrative authentication and bypass environment variable configurations.
**Prevention:** Ensure sensitive operations exclusively rely on injected secrets/environment variables and gracefully reject operations if configurations are absent.
