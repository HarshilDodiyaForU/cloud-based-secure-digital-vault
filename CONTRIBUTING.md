# Engineering Contributor Guidelines

This repository accepts PRs that pass extreme security scrutiny. Every proposed change to `frontend/src/utils/encryption.js` or backend file streams operates under the microscope of our zero-knowledge boundary.

## Ground Rules for Committers

1. **Test Driven Submissions:** Any mutation to cryptographic handlers must be backed by unit tests verifying array bounds, buffer integrity, and memory cleanup.
2. **Console.log() Ban:** Do **NOT** log `CryptoJS` key objects, passwords, or salts under any circumstances. CI pipelines will fail PRs possessing raw output dumps in critical files.
3. **Conventional Commits:** Adhere to strictly structured commit messages.
   - `feat(crypto): migrate PBKDF2 to Argon2id`
   - `fix(auth): correct JWT expiration delta`
   - `sec(core): patch CBC padding oracle vulnerability`

## Pull Request Lifecycle

1. Fork the architecture and create an isolated branch `feat/your-ticket-name`.
2. Ensure your local `backend` and `frontend` pass the standard `npm test` suite (specifically checking TC-E04 boundaries).
3. Submit the Pull Request ensuring the built-in PR template is filled out mathematically justifying your changes.
4. Two distinct approvals (including one primary cryptographer/maintainer) are required before `main` branch merges.

Thank you for engineering at the bleeding edge of trustless computing.
