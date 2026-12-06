# API Specification: Role-Based Access Control (RBAC)

Dokumen ini berisi spesifikasi endpoint untuk pengelolaan **Roles**, **Permissions**, serta penetapan relasi **Permissions ke Role** dan **Roles ke User**.

- **Base URL:** `http://localhost:3000`
- **Content-Type:** `application/json`

---

## Ringkasan Endpoint

| Fitur | Method | Endpoint | Status Sukses |
| :--- | :--- | :--- | :--- |
| Buat Role | `POST` | `/roles` | `201 Created` |
| Daftar Roles | `GET` | `/roles` | `200 OK` |
| Detail Role | `GET` | `/roles/:id` | `200 OK` |
| Ubah Role | `PATCH` | `/roles/:id` | `200 OK` |
| Hapus Role (Soft Delete) | `DELETE` | `/roles/:id` | `200 OK` |
| Buat Permission | `POST` | `/permissions` | `201 Created` |
| Daftar Permissions | `GET` | `/permissions` | `200 OK` |
| Detail Permission | `GET` | `/permissions/:id` | `200 OK` |
| Ubah Permission | `PATCH` | `/permissions/:id` | `200 OK` |
| Hapus Permission (Soft Delete) | `DELETE` | `/permissions/:id` | `200 OK` |
| Lihat Permissions pada Role | `GET` | `/roles/:roleId/permissions` | `200 OK` |
| Assign Permissions ke Role | `PUT` | `/roles/:roleId/permissions` | `200 OK` |
| Lihat Roles pada User | `GET` | `/users/:userId/roles` | `200 OK` |
| Assign Roles ke User | `PUT` | `/users/:userId/roles` | `200 OK` |

---

## 1. Roles (`/roles`)

### `POST /roles` — Membuat role baru

**Request Body**
```json
{
  "nama": "ADMIN",
  "description": "Akses penuh pengelolaan sistem"
}
```
- `nama` (`string`, wajib, maks. 65 karakter, unik).
- `description` (`string | null`, opsional).

**Response `201 Created`**
```json
{
  "statusCode": 201,
  "message": "Role berhasil dibuat",
  "data": {
    "id": "7957cd3c-a37d-4fa4-a8ac-079ac88ee839",
    "nama": "ADMIN",
    "description": "Akses penuh pengelolaan sistem",
    "createdAt": "2026-12-05T20:58:27.431Z",
    "updatedAt": "2026-12-05T20:58:27.431Z",
    "deletedAt": null
  }
}
```

**Kemungkinan Error**
- `400 Bad Request`: Validasi DTO gagal.
- `409 Conflict`: `Nama role sudah digunakan`.

---

### `GET /roles` — Mengambil semua role aktif beserta relasi `permissions`

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "data": [
    {
      "id": "7957cd3c-a37d-4fa4-a8ac-079ac88ee839",
      "nama": "ADMIN",
      "description": "Akses penuh pengelolaan sistem",
      "createdAt": "2026-12-05T20:58:27.431Z",
      "updatedAt": "2026-12-05T20:58:27.431Z",
      "deletedAt": null,
      "permissions": []
    }
  ]
}
```

---

### `GET /roles/:id` — Mengambil detail satu role berdasarkan UUID

**Path Parameter**
- `id` (`UUID v4`, wajib)

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "data": {
    "id": "7957cd3c-a37d-4fa4-a8ac-079ac88ee839",
    "nama": "ADMIN",
    "description": "Akses penuh pengelolaan sistem",
    "createdAt": "2026-12-05T20:58:27.431Z",
    "updatedAt": "2026-12-05T20:58:27.431Z",
    "deletedAt": null,
    "permissions": []
  }
}
```

**Kemungkinan Error**
- `400 Bad Request`: `Validation failed (uuid is expected)`.
- `404 Not Found`: `Role tidak ditemukan`.

---

### `PATCH /roles/:id` — Memperbarui `nama` dan/atau `description` role

**Path Parameter**
- `id` (`UUID v4`, wajib)

**Request Body**
```json
{
  "nama": "SUPER_ADMIN",
  "description": "Deskripsi role sudah diperbarui"
}
```

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "message": "Role berhasil diperbarui",
  "data": {
    "id": "7957cd3c-a37d-4fa4-a8ac-079ac88ee839",
    "nama": "SUPER_ADMIN",
    "description": "Deskripsi role sudah diperbarui",
    "createdAt": "2026-12-05T20:58:27.431Z",
    "updatedAt": "2026-12-05T21:00:33.163Z",
    "deletedAt": null,
    "permissions": []
  }
}
```

**Kemungkinan Error**
- `400 Bad Request`: Validasi gagal.
- `404 Not Found`: `Role tidak ditemukan`.
- `409 Conflict`: `Nama role sudah digunakan`.

---

### `DELETE /roles/:id` — Soft delete role

**Path Parameter**
- `id` (`UUID v4`, wajib)

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "message": "Role berhasil dihapus"
}
```

**Kemungkinan Error**
- `400 Bad Request`: Format UUID tidak valid.
- `404 Not Found`: `Role tidak ditemukan`.

---

## 2. Permissions (`/permissions`)

### `POST /permissions` — Membuat permission baru

**Request Body**
```json
{
  "nama": "books.create",
  "description": "Menambahkan data buku"
}
```
- `nama` (`string`, wajib, maks. 65 karakter, unik).
- `description` (`string | null`, opsional).

**Response `201 Created`**
```json
{
  "statusCode": 201,
  "message": "Permission berhasil dibuat",
  "data": {
    "id": "458c0855-1884-4496-b0c7-d8637d0250d1",
    "nama": "books.create",
    "description": "Menambahkan data buku",
    "createdAt": "2026-12-05T20:59:44.050Z",
    "updatedAt": "2026-12-05T20:59:44.050Z",
    "deletedAt": null
  }
}
```

**Kemungkinan Error**
- `400 Bad Request`: Validasi DTO gagal.
- `409 Conflict`: `Nama permission sudah digunakan`.

---

### `GET /permissions` — Mengambil semua permission aktif

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "data": [
    {
      "id": "458c0855-1884-4496-b0c7-d8637d0250d1",
      "nama": "books.create",
      "description": "Menambahkan data buku",
      "createdAt": "2026-12-05T20:59:44.050Z",
      "updatedAt": "2026-12-05T20:59:44.050Z",
      "deletedAt": null
    }
  ]
}
```

---

### `GET /permissions/:id` — Mengambil detail satu permission berdasarkan UUID

**Path Parameter**
- `id` (`UUID v4`, wajib)

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "data": {
    "id": "458c0855-1884-4496-b0c7-d8637d0250d1",
    "nama": "books.create",
    "description": "Menambahkan data buku",
    "createdAt": "2026-12-05T20:59:44.050Z",
    "updatedAt": "2026-12-05T20:59:44.050Z",
    "deletedAt": null,
    "roles": []
  }
}
```

**Kemungkinan Error**
- `400 Bad Request`: `Validation failed (uuid is expected)`.
- `404 Not Found`: `Permission tidak ditemukan`.

---

### `PATCH /permissions/:id` — Memperbarui `nama` dan/atau `description` permission

**Path Parameter**
- `id` (`UUID v4`, wajib)

**Request Body**
```json
{
  "description": "Menambahkan dan mengelola data buku"
}
```

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "message": "Permission berhasil diperbarui",
  "data": {
    "id": "458c0855-1884-4496-b0c7-d8637d0250d1",
    "nama": "books.create",
    "description": "Menambahkan dan mengelola data buku",
    "createdAt": "2026-12-05T20:59:44.050Z",
    "updatedAt": "2026-12-05T21:00:33.163Z",
    "deletedAt": null
  }
}
```

**Kemungkinan Error**
- `400 Bad Request`: Validasi gagal.
- `404 Not Found`: `Permission tidak ditemukan`.
- `409 Conflict`: `Nama permission sudah digunakan`.

---

### `DELETE /permissions/:id` — Soft delete permission

**Path Parameter**
- `id` (`UUID v4`, wajib)

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "message": "Permission berhasil dihapus"
}
```

**Kemungkinan Error**
- `400 Bad Request`: Format UUID tidak valid.
- `404 Not Found`: `Permission tidak ditemukan`.

---

## 3. Assign Permissions ke Role (`/roles/:roleId/permissions`)

### `GET /roles/:roleId/permissions` — Melihat daftar permission milik suatu role

**Path Parameter**
- `roleId` (`UUID v4`, wajib)

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "data": {
    "roleId": "7957cd3c-a37d-4fa4-a8ac-079ac88ee839",
    "nama": "ADMIN",
    "permissions": [
      {
        "id": "458c0855-1884-4496-b0c7-d8637d0250d1",
        "nama": "books.create",
        "description": "Menambahkan dan mengelola data buku",
        "createdAt": "2026-12-05T20:59:44.050Z",
        "updatedAt": "2026-12-05T21:00:33.163Z",
        "deletedAt": null
      }
    ]
  }
}
```

**Kemungkinan Error**
- `400 Bad Request`: Format UUID tidak valid.
- `404 Not Found`: `Role tidak ditemukan`.

---

### `PUT /roles/:roleId/permissions` — Menetapkan/menyinkronkan daftar permission ke role

**Path Parameter**
- `roleId` (`UUID v4`, wajib)

**Request Body**
```json
{
  "permissionIds": [
    "458c0855-1884-4496-b0c7-d8637d0250d1"
  ]
}
```
- `permissionIds` (`string[]`, array UUID v4 unik; mengirim `[]` akan mengosongkan seluruh permission pada role tersebut).

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "message": "Permission pada role berhasil diperbarui",
  "data": {
    "roleId": "7957cd3c-a37d-4fa4-a8ac-079ac88ee839",
    "nama": "ADMIN",
    "permissions": [
      {
        "id": "458c0855-1884-4496-b0c7-d8637d0250d1",
        "nama": "books.create",
        "description": "Menambahkan dan mengelola data buku",
        "createdAt": "2026-12-05T20:59:44.050Z",
        "updatedAt": "2026-12-05T21:00:33.163Z",
        "deletedAt": null
      }
    ]
  }
}
```

**Kemungkinan Error**
- `400 Bad Request`: Format bukan UUID, array tidak unik, atau sebagian ID tidak ditemukan di database:
  ```json
  {
    "message": "Sebagian permissionId tidak ditemukan",
    "missingIds": [
      "458c0855-1884-4496-b0c7-d8637d0250d9"
    ]
  }
  ```
- `404 Not Found`: `Role tidak ditemukan`.

---

## 4. Assign Roles ke User (`/users/:userId/roles`)

### `GET /users/:userId/roles` — Melihat daftar role milik suatu user

**Path Parameter**
- `userId` (`UUID v4`, wajib)

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "data": {
    "userId": "d4694f88-3777-46c1-adeb-3040c4cb230c",
    "nama": "Ferdi Saputra",
    "roles": [
      {
        "id": "7957cd3c-a37d-4fa4-a8ac-079ac88ee839",
        "nama": "ADMIN",
        "description": "Akses penuh pengelolaan sistem",
        "createdAt": "2026-12-05T20:58:27.431Z",
        "updatedAt": "2026-12-05T20:58:27.431Z",
        "deletedAt": null
      }
    ]
  }
}
```

**Kemungkinan Error**
- `400 Bad Request`: Format UUID tidak valid.
- `404 Not Found`: `User tidak ditemukan`.

---

### `PUT /users/:userId/roles` — Menetapkan/menyinkronkan daftar role ke user

**Path Parameter**
- `userId` (`UUID v4`, wajib)

**Request Body**
```json
{
  "roleIds": [
    "7957cd3c-a37d-4fa4-a8ac-079ac88ee839"
  ]
}
```
- `roleIds` (`string[]`, array UUID v4 unik; mengirim `[]` akan mencabut seluruh role pada user tersebut).

**Response `200 OK`**
```json
{
  "statusCode": 200,
  "message": "Role pada user berhasil diperbarui",
  "data": {
    "userId": "d4694f88-3777-46c1-adeb-3040c4cb230c",
    "nama": "Ferdi Saputra",
    "roles": [
      {
        "id": "7957cd3c-a37d-4fa4-a8ac-079ac88ee839",
        "nama": "ADMIN",
        "description": "Akses penuh pengelolaan sistem",
        "createdAt": "2026-12-05T20:58:27.431Z",
        "updatedAt": "2026-12-05T20:58:27.431Z",
        "deletedAt": null
      }
    ]
  }
}
```

**Kemungkinan Error**
- `400 Bad Request`: Format bukan UUID, array tidak unik, atau sebagian ID tidak ditemukan di database:
  ```json
  {
    "message": "Sebagian roleId tidak ditemukan",
    "missingIds": [
      "7957cd3c-a37d-4fa4-a8ac-079ac88ee790"
    ]
  }
  ```
- `404 Not Found`: `User tidak ditemukan`.