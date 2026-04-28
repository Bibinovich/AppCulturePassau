## 2026-04-28 - Express Header Sent Errors and Fallback Logic
**Vulnerability:** Double declaration with hardcoded fallback and missing early return on Express responses.
**Learning:** Express res.json/res.status methods do not return automatically, causing fallbacks to execute and potential header errors.
**Prevention:** Always use return statement when sending a response inside route handlers when logic exists below it.
