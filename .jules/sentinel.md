## 2024-06-26 - Insecure Admin Password Fallback
**Vulnerability:** A hardcoded password fallback (`|| "admin123"`) was found in `/api/dashboard/login` for the admin account, along with an invalid redeclaration of the `adminPassword` variable.
**Learning:** This likely occurred during development as a quick way to bypass environment variable configuration, but it creates a critical vulnerability if deployed to production without the environment variable set.
**Prevention:** Remove the hardcoded fallback completely. Rely solely on the securely configured `process.env.ADMIN_USER_PASSWORD`. Ensure variables are declared correctly without shadowing or redeclaration errors.
