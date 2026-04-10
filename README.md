<div align="center">
  <img src="./docs/screenshots/logo.png" alt="Cloud Vault Logo" width="120" onerror="this.src='https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Black_lock_icon.svg/200px-Black_lock_icon.svg.png'" />

  # Cloud-Based Secure Digital Vault
  
  **Zero-Knowledge Encrypted Cloud Storage Application** <br/>
  *The server stores your files — but is cryptographically incapable of reading them.*

  > **Adversary Model:** Assumes full compromise of backend infrastructure (MongoDB + AWS S3) but no access to user password or client runtime.

  *A production-grade implementation of verifiable client-side AES-256 cryptography.*

  <br />

  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
  [![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
  [![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
  [![Cryptography](https://img.shields.io/badge/Cryptography-AES--256-DC382D)](#-the-zero-knowledge-guarantee)
  [![Build Status](https://img.shields.io/github/actions/workflow/status/HarshilDodiyaForYou/cloud-based-secure-digital-vault/node.js.yml?branch=main)](https://github.com/HarshilDodiyaForYou/cloud-based-secure-digital-vault/actions)
</div>

<br/>

## 📖 Overview

The Cloud-Based Secure Digital Vault fundamentally diverges from traditional "encryption-in-transit" or "encryption-at-rest" paradigms. Traditional providers hold both the ciphertext and the encryption keys, leaving data vulnerable to infrastructure compromise or supply-chain attacks. 

This repository implements a **mathematic Zero-Knowledge Architecture** utilizing the MERN stack and AWS S3. Through rigorous client-side operation, the server is rendered mathematically incapable of decrypting user payloads, shifting trust from infrastructure compliance directly to cryptographic algorithms.

## 🛡️ The Zero-Knowledge Guarantee

> [!CAUTION]
> **Provable Impossibility of Server-Side Decryption:**
> Even in a catastrophic breach scenario where an attacker gains simultaneous administrative access to both the **MongoDB Atlas Database** and the **AWS S3 Bucket**, they obtain only opaque AES-256 ciphertext and initialization vectors.
> 
> 1. The user's master password **never** leaves the browser memory.
> 2. The derived AES key is injected, utilized, and garbage-collected entirely client-side.
> 3. The payload traversing the HTTPS transport layer is strictly pre-encrypted ciphertext.
>
> Assuming AES-256 (FIPS 197) remains unbroken, decrypting the extracted database/S3 dump is computationally infeasible. **(Verified via TC-E07)**

## ⚡ Technical Capabilities

| Capability | Engineering Implementation |
| :--- | :--- |
| **Client-Side Symmetrical Parsing** | Symmetrical `AES-256-CBC` implemented via Web Workers / JS Virtual Machine. |
| **High-Entropy Key Derivation** | Browser-computed `PBKDF2` with a 10,000-iteration configuration against user passwords. |
| **Stateless Auth Matrix** | `JWT HS256` payload signatures mapped to `bcrypt` (Cost `12`) identity hashes. |
| **Expiring Cryptographic Links** | Secure proxy routing utilizing `UUID v4` with server-side MongoDB TTL index garbage collection. |
| **Formal Threat Verification** | Full STRIDE system modeling. Passing assertions on Network Payload Segregation (**TC-E04**) and Decryption Deniability (**TC-E07**). |

## 🏗️ High-Level Architecture

For an exhaustive breakdown of the derivation pipelines and S3 staging streams, see [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).

```text
       [ BROWSER ENGINE ]                          [ NODE.JS SERVER ]                    [ DATA STORAGE ]
                                                           │                                     │
 User File                                                 │                                     │
    │        ┌──────────────┐      S3 Signed URL /         │                                     │
    └───►───►│ AES-256 CBC  ├──────► HTTPS POST ──────────►│ Validation + Routing ────────► MongoDB (Metadata: IV/Salt)
 Password ──►│ PBKDF2 (10k) │     (Ciphertext ONLY)        │                                     │
             └──────────────┘                              │                                     └───► AWS S3 (Ciphertext Blob)
    ▲               ▲                                      │
    │               │                                  (Boundary) ◄── Neither Server nor Storage retains the key.
 (Key Derived and Destroyed Here)
```

## 🚀 Quick Start (Local Deployment)

### Prerequisites
- Node.js 18.x LTS
- MongoDB Atlas Cluster (Free Tier M0 sufficient)
- AWS S3 Bucket with IAM API access

### Initialization
```bash
git clone https://github.com/HarshilDodiyaForYou/cloud-based-secure-digital-vault.git
cd cloud-based-secure-digital-vault
```

### Backend Spinup
```bash
cd backend
npm ci
cp .env.example .env  # Populate your DB and AWS credentials
npm run dev           # Initializes nodemon cluster on port 5000
```

### Frontend Spinup
```bash
cd ../frontend
npm ci
npm start             # Binds React architecture to localhost:3000
```

## 🧪 Cryptographic Verification Tests (Test Proofs)

This system has been evaluated through 34 end-to-end integration constraints. Two critical proofs ensure architectural integrity:

> **[Proof] TC-E04: Network Payload Segregation**
> Validation via network ingress monitoring. During file `POST` operations, analysis of TCP packets confirms that plaintext keys or bytes are absent. Payload is exclusively Base64 AES ciphertext.

> **[Proof] TC-E07: Decryption Deniability**
> Validation via isolated offline analysis. S3 binary blocks combined with MongoDB Document dumps are mathematically proven to yield zero plaintext bytes without the originating user state.

## 📚 Engineering Documentation

Detailed documentation mapping architecture, API surfaces, and threat models:
- [System Architecture & Cryptographic Flow](./docs/ARCHITECTURE.md)
- [Zero-Knowledge Theory & STRIDE Threat Analysis](./docs/SECURITY.md)
- [API Reference & Route Boundaries](./docs/API.md)

## 📄 Academic Research & IEEE Context

Developed by **Harshil Dodiya** and **Sarjna Pandya** under the supervision of **Dr. Deepak Kumar** (Institute of Advanced Research, Gandhinagar). The mathematical and implementation assertions in this repository serve as the practical foundation for formal IEEE conference publication on decentralized trust methodologies in cloud infrastructure.

## 🤝 Contribution & Security Scrutiny

This library mandates strict code-level review for any modifications impacting the `Utils` cryptography wrapper or Express middleware routing. Please review:
- [CONTRIBUTING.md](./CONTRIBUTING.md) for code standards.
- [SECURITY.md](./SECURITY.md) for responsible disclosure rules regarding vulnerability isolation.

---
*MIT License © 2026 Harshil Dodiya and Sarjna Pandya*
