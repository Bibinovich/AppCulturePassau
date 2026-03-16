## 2024-05-24 - [Fix hardcoded admin password fallback]
**Vulnerability:** A hardcoded admin password fallback ("admin123") was present in the `/api/dashboard/login` route.
**Learning:** Hardcoded secrets in code repositories are extremely dangerous and can easily be exploited by anyone with source code access or if an attacker guesses the default fallback value. The check prior to the fallback was rendered useless because the fallback assigned a valid truthy string.
**Prevention:** Always rely strictly on environment variables for sensitive authentication values and ensure failure is handled securely (e.g. throwing 500 when missing) without supplying default fallback credentials.
