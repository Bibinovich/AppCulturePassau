## 2026-04-22 - Fixed Hardcoded Admin Credentials Fallback
**Vulnerability:** A hardcoded fallback password ("admin123") was present in the `/api/dashboard/login` route.
**Learning:** This existed because of a duplicate variable declaration attempt to provide a fallback value for `adminPassword` after already checking if `process.env.ADMIN_USER_PASSWORD` existed. The duplicate declaration caused `adminPassword` to become `"admin123"` if it wasn't set earlier, but this bypassed the earlier error check in practical terms or created a dangerous default if the app continued.
**Prevention:** Always rely strictly on secure environment variables for admin authentication. Never include hardcoded fallback passwords like `"admin123"` in production code, even for perceived convenience.
