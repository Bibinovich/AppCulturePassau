## 2026-04-24 - Hardcoded Admin Credentials Fallback
**Vulnerability:** A hardcoded admin password fallback ('admin123') and missing returns in Express routes were found.
**Learning:** The fallback bypassed environment variable configurations, and the missing early returns risked ERR_HTTP_HEADERS_SENT.
**Prevention:** Ensure environment variables are strictly enforced and always explicitly return responses in Express routes.
