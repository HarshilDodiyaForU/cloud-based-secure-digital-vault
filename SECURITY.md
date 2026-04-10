# Security Vulnerability Policy

We take the security of this cryptographic vault extremely seriously. As a zero-knowledge architecture, the primary vector of defense is the core encryption primitive and memory-handling within the browser.

## Supported Versions

| Version | Status |
| ------- | ------------------ |
| v1.0.x  | :white_check_mark: Supported |
| < v1.0  | :x: Unsupported    |

## Formal Incident Disclosure

> [!CAUTION]
> **Vulnerabilities must never be discussed in public GitHub Issues.**
> Due to the sensitive nature of cryptography implementations, we mandate a strict responsible disclosure cycle.

If you subvert the architecture, resulting in:
1. **Plaintext leak in transit or at rest.**
2. **Server-side capability to reverse AES ciphertext arrays without the end-user password.**
3. **Cross-tenant data exposure.**

Please contact the system architects via direct correspondence.

### Triage Expectations
1. **Acknowledgment:** You will receive a formal acknowledgment within 24 hours.
2. **Reproduction:** Maintainers will attempt to reproduce the PoC against TC-E04 limits.
3. **Patch Window:** We will assign a CVE (if applicable) and orchestrate a patch release within 14 days prior to public disclosure.
