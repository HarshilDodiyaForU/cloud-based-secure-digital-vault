# Production API Specification

The Cloud Vault RESTful API operates explicitly over `HTTPS/TLS` and serves JSON payloads exclusively.

**Base URL Context:** `/api/v1`

## 1. Authentication Services Router (`/auth`)

Handles initial Identity Provider provisioning. Does **not** interact with cryptographic file keys.

### `POST /auth/register`
**Objective:** Provision tenant environment and issue JWT.
- **Request Body Payload:**
  ```json
  {
    "email": "user@domain.com",
    "password": "HighEntropyClearTextPassword123!",
    "name": "Jane Doe"
  }
  ```
- **Response `201 Created`:**
  Returns `bcyrpt` securely serialized user payload and HS256 JWT.

### `POST /auth/login`
**Objective:** Stateless authorization.
- **Response `200 OK`:** Valid JWT bearer artifact.

---

## 2. File Metadata Services Router (`/files`)

*Security Context: All routes enforce Bearer Token validation via `jwt.verify()` middleware.*

### `POST /files/upload`
**Objective:** Stage and commit Zero-Knowledge ciphertext to AWS S3.
- **Content-Type:** `multipart/form-data`
- **Fields Expected:**
  - `file`: Boundary-encoded raw binary stream spanning strictly ciphertext bytes.
  - `salt`: Hexadecimal string representing PBKDF2 injection base.
  - `iv`: Hexadecimal string of 16-byte initialization vector.
  - `originalName`: Client-side encrypted string or base string.
- **Behavior:** Streams binary to S3 (`PutObject`). Commits metadata document to Mongo.
- **Response `201 Created`:** Populated Document ID.

### `GET /files/:id/download`
**Objective:** Egress routing of secure ciphertext.
- **Authorization Enforcement:** `Document.ownerId` must strictly equal `Token.userId`.
- **Response `200 OK`:** Transmits pre-signed temporal S3 hyperlink for high-speed client ingress, actively bypassing Node.js buffer exhaustion.

### `DELETE /files/:id`
**Objective:** Hard-deletion cascading sequence.
- **Behavior:** Fires `s3.deleteObject()` to erase physical bounds, follows with MongoDB atomic `.deleteOne()`.

---

## 3. Cryptographic Link Routing (`/files/share`)

### `POST /files/:fileId/share`
**Objective:** Spin up a Temporal access token for cross-tenant sharing.
- **Body Context:**
  ```json
  {
    "expiresInHours": 24
  }
  ```
- **Execution:** Generates cryptographically secure `UUIDv4`. Mounts to MongoDB via a defined `TTL` property ensuring deterministic database-level garbage collection.
- **Response `200 OK`:** `{ token: "uuid-string" }`

### `GET /files/share/:token`
**Objective:** Public (Anonymous) ingress to specific Vault objects.
- **Behavior:** Validates token against unexpired Mongo registry. Passes standard ciphertext.
- **Zero-Knowledge Requirement:** The caller must transmit the out-of-band master password in their local React VM to parse the resulting blob. The API serves only garbled bits.
