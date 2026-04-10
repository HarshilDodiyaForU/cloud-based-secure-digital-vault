# System Threat Model & Security Theory

This document outlines the formal security assumptions and threat vectors evaluated for the Cloud-Based Secure Digital Vault architecture.

## 1. Zero-Knowledge Threat Model-Based Argument

Let **$P$** = User Plaintext File  
Let **$K$** = User Master Password (Key)  
Let **$E(x)$** = Encryption Algorithm (AES-256-CBC)  
Let **$C$** = Ciphertext  

The fundamental operation occurs **exclusively in Browser Context**:  
$C = E_{K}(P)$

**Key Lifecycle:**
- Derived via PBKDF2 in browser memory
- Used transiently for AES encryption/decryption
- Never persisted, transmitted, or logged
- Garbage-collected after operation completes

The network transport $T(x)$ transmits strictly the outcome $C$ to the server $S$.
Therefore, the state of the Server $S$ contains only $\{C, \text{salt}\}$. 

By cryptographic laws defined under FIPS 197 for AES-256, if $|K| \ge 256$ bits of entropy, the inverse operation $E^{-1}_{K}(C) = P$ is computationally impossible using purely $C$ without $K$. 

Since $K$ intersects no physical server log or transport payload (Verified TC-E04), **Server $S$ cryptographically asserts a Zero-Knowledge state regarding $P$.**

## 2. Adversarial Scenarios

To rigorously evaluate the system's defenses, we simulate a catastrophic infrastructure failure.

### Scenario A: Full Database & S3 Breach
In this vector, an Advanced Persistent Threat (APT) acquires root access to both MongoDB Atlas and the AWS S3 storage buckets.

**Attacker Gains:**
- MongoDB Metadata (Initialization Vectors, Salts, Encrypted Filenames)
- AWS S3 Cryptographic Blobs (Ciphertext)

**Attacker Lacks:**
- The payload owner's vault password
- The derived AES-256 key 

**Resulting State:**
- The attacker cannot invoke deriving operations from the recorded PBKDF2 outputs without the initial password entropy.
- The AES-256-CBC ciphertext remains uniformly opaque.
- **Conclusion:** The architecture maintains payload confidentiality under total infrastructure compromise.

## 3. STRIDE Threat Analysis Framework

We evaluate the boundary defenses based on the Microsoft STRIDE methodology.

| Threat Category | Applied Vector | Mitigation Implementation | Efficacy Status |
| :--- | :--- | :--- | :---: |
| **Spoofing Identity** | Attacker impersonates User via session replay. | Handled via short-lived JWTs (24h) and strict CORS bindings. Password verification relies on iterative `bcrypt` hashes (Work Factor: 12) mitigating swift brute-force capability. | **High** |
| **Tampering** | Modification of AWS S3 ciphertext blobs or MongoDB document states. | **Current Vulnerability:** Target backend relies on generic AES-CBC. While backend enforces user ID mapping on updates, raw blob manipulation is feasible without AEAD. | **Partial** / Requires AES-GCM |
| **Repudiation** | Client denies file upload or generation of share links. | Requests are tied inherently to the user's derived JWT token mapped to their unique URI schema footprint. Lack of a strict append-only ledger limits deep forensics. | **Moderate** |
| **Information Disclosure** | Database dump exposes file structures or contents. | The Zero-Knowledge primitive blocks exposure of file bodies. Naming conventions are hashed/encrypted locally prior to dispatch. | **Absolute** |
| **Denial of Service** | Volumetric load exhausts Node.js event loop or AWS egress bandwidth. | Core Node process lacks explicit rate-limiting middleware (Token-Bucket/Leaky-Bucket algorithm). Infrastructure DoS is inherently possible. | **Low** / Requires API Gateway |
| **Elevation of Privilege** | Horizontal tenant isolation failure (User A reading User B file). | Deep validation constraints in every Express controller `req.user.id === requestedFile.ownerId`. Strict database schemas block arbitrary query injections. | **High** |

## 4. Vulnerability Mitigation Path

To reach enterprise stability, the following operational gaps are explicitly tracked for resolution:

1. **Cryptographic Algorithm Upgrade:** Deprecate AES-CBC for Galois/Counter Mode (AES-GCM) to enforce cryptographic integrity validation natively against ciphertext tampering.
2. **Key Derivation Deepening:** Pivot from NIST PBKDF2 to Argon2id to leverage memory-hard hashing, effectively blocking parallelized GPU/ASIC password cracking.
3. **Immutability Logging:** Engineer AWS Kinesis or append-only Mongo tracking on all mutations (Read/Write/Delete) to enforce forensic repudiation tracing.
