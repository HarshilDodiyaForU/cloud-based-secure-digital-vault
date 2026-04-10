# Architectural Topography

## 1. The Zero-Knowledge Paradigm

This architecture is deliberately partitioned to create a "trustless" backend. Trustless implies that the user does not need to trust the physical infrastructure administrators (DBAs, DevOps engineers) to maintain the confidentiality of their data.

The foundation of this trust is algorithmic, rather than policy-based. 

### 1.1 The Cryptographic Primitive Boundary
The system boundary is strictly drawn at the client's Web Browser DOM. 
1. **Plaintext and Passwords** enter the system state.
2. The UI layer delegates to `CryptoJS`.
3. `CryptoJS` executes `PBKDF2` to expand the human password into a high-entropy 256-bit byte array.
4. The file object is parsed into an ArrayBuffer and symmetrically encrypted utilizing `AES-256-CBC`.
5. Upon completion of the ciphertext transformation, the DOM explicitly drops references to the intermediate key memory.

## 2. Infrastructure Layering

The repository separates concerns across three physical boundaries to enforce the threat model:

### Presentation Layer (React 18)
- Executes all cryptographic mathematics.
- Translates binary blobs to Base64 transit strings.
- Operates strict routing logic using standard token storage.

### Application Layer (Node.js/Express)
- Operates strictly as a stateless router and policy enforcer.
- Translates JWTs (HS256) into access control boundaries mapped to MongoDB primary keys `_id`.
- Has absolutely no dependencies or capabilities for parsing incoming encrypted blobs.

### Data persistence Layer
To mitigate monolithic compromise vectors, storage is bifurcated:
- **MongoDB Atlas:** Houses structured metadata. Schemas include relational mappings between generic `Users` and `Files`, storing the `salt` and `iv` components necessary for the browser to initiate decryption.
- **AWS S3 Pipeline:** Operates purely as a highly available bit-bucket. Stores raw ciphertext blobs. 

By separating the metadata from the raw encrypted binaries, an attacker cannot even map which file belongs to which application user from a raw S3 breach alone.

## 3. Data Flow Diagram 

```text
[ CLIENT ]                                 [ FRONTEND VIRTUAL MACHINE ]
    │                                                    │
    │  1. Provide File (Cleartext)                       │
    ├───►─────────────────────────────────────────────►  │
    │                                                    │
    │  2. Prompt Vault Password                          │
    ├───►─────────────────────────────────────────────►  │
    │                                                    │
    │                                                    ├─► [ AES ENGINE ]
    │                                                    │     - Derive Key (PBKDF2)
    │                                                    │     - Generate IV + Salt
    │                                                    │     - Encrypt Payload (AES-CBC)
    │                                                    │     - Drop Key Reference
    │                                                    │
    │                                                    │
    │       [ INTERNET: TLS PIPELINE ]                   │
    │            (Only Ciphertext)                       │
    │       ◄─────────────────────────────────────────◄  │
    ▼                                                    ▼
```

## 4. Engineering Trade-Offs & Performance

Building a Zero-Knowledge system entirely in the client introduces deliberate operational costs. As engineers, we acknowledge the following constraints:

### 4.1 Cryptographic Overhead (CPU Latency)
- **Cost:** Deriving keys via PBKDF2 at 10,000 iterations enforces an intentional CPU penalty to deter brute forcing.
- **Impact:** Low-end mobile devices will experience a ~200-500ms delay during the local vault unlock pipeline.

### 4.2 Browser Memory Constraints
- **Cost:** Operating on entire file buffers inside the JS Virtual Machine before upload invokes V8 memory bounds.
- **Impact:** File limits are organically bound near ~50MB to prevent `ArrayBuffer` exhaustion. **Mitigation:** Future migrations to `SubtleCrypto` streaming APIs will bypass this.

### 4.3 Why AES-256-CBC (over AES-GCM)?
A primary critique of the current iteration is the lack of Authenticated Encryption with Associated Data (AEAD) via AES-GCM.
- **Selection Justification:** `AES-256-CBC` was explicitly chosen for V1 due to the deterministic implementation stability of `CryptoJS` and wide backwards-compatibility across disparate browser runtimes without polyfills.
- **Limitation:** CBC guarantees data confidentiality but is susceptible to malleability/padding oracle vectors if an active Man-In-The-Middle tampers with the ciphertext.
- **Evolution:** V2 roadmap isolates the encryption logic to the native Web Crypto API utilizing `AES-GCM` for built-in integrity tagging.
