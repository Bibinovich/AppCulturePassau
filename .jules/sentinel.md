## 2024-05-15 - [Hardcoded Default Admin Password Bypass]
**Vulnerability:** A hardcoded default password (`admin123`) was present as a fallback for the admin login if the `ADMIN_USER_PASSWORD` environment variable evaluation was somehow bypassed or re-assigned locally.
**Learning:** Even if an environment variable is checked initially for existence, subsequently assigning a default fallback value using `|| "default"` can introduce a critical vulnerability where the intended security requirement (forcing an env variable) is quietly bypassed.
**Prevention:** Always rely strictly on the presence of required environment variables for sensitive secrets and ensure that failure to provide them results in a hard error, without ever substituting a hardcoded default in production code.
