# Security and Architecture

Treat data, access control, and existing contracts as product behavior. Visual work does not authorize weakening security or changing persistence.

- Enforce authentication and authorization on the server for every protected operation. A hidden button is not access control.
- Validate untrusted inputs at the server boundary and preserve existing data-integrity rules.
- Keep server secrets out of client bundles, public environment variables, logs, and screenshots.
- If using Turnstile, validate every token server-side with Cloudflare Siteverify. Handle expiry, replay, and failure without trusting the client widget.
- Review dependency maintenance, license, advisories, and peer compatibility before installation. Avoid unreviewed scripts and package lifecycle side effects.
- Do not migrate a backend, database, auth provider, API contract, or deployment solely to fit the preferred stack.
- Never use real user data in tests without authorization. Keep test fixtures synthetic and clearly labeled.
- Do not disable authorization, validation, rate limits, or security checks to make a test pass.
