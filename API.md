# CSEC ASTU Portfolio — Backend API Documentation

REST API specification mapped 1-to-1 to the frontend models and flows in this repository (`src/data/events.ts`, `src/data/projects.ts`, `src/components/PartnerDialog.tsx`, and `src/pages/AdminPage.tsx`).

Machine-readable OpenAPI 3.1 spec: [`openapi.yaml`](./openapi.yaml)

---

## 1. Base Conventions

- **Base URL (Production):** `https://api.csec-astu.org/api/v1`
- **Base URL (Local Dev):** `http://localhost:4000/api/v1`
- **Content-Type:** `application/json` (except image uploads: `multipart/form-data`)
- **Authentication:** `HttpOnly`, `Secure`, `SameSite=Lax` session cookie (recommended) or `Authorization: Bearer <token>` on all `/admin/*` endpoints.
- **CORS:** Allow credentials from the deployed frontend origin (`https://csec-astu.org` and `http://localhost:5173`).

### Standard Error Envelope

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Event title is required.",
    "details": [{ "field": "title", "issue": "must be at least 3 characters" }]
  }
}
```

### Common Status Codes

| Code | Meaning |
| --- | --- |
| `200 OK` | Request succeeded |
| `201 Created` | Resource created |
| `204 No Content` | Resource deleted |
| `400 Bad Request` | Validation or malformed payload error |
| `401 Unauthorized` | Missing or invalid authentication session |
| `403 Forbidden` | Authenticated user lacks required role |
| `404 Not Found` | Requested record does not exist |
| `413 Payload Too Large` | Uploaded file exceeds 5 MB limit |
| `429 Too Many Requests` | Rate limit exceeded |
| `500 Internal Server Error` | Unexpected server error |

---

## 2. Authentication

Replaces the frontend demo code (`csec-demo`) in `src/pages/AdminPage.tsx`.

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/auth/login` | Public | Verify officer credentials and set `HttpOnly` session cookie |
| `POST` | `/auth/logout` | Admin | Clear session cookie / revoke token |
| `GET` | `/auth/me` | Admin | Return the currently signed-in officer |

### `POST /auth/login`

Request:

```json
{
  "email": "officer@csec-astu.org",
  "password": "••••••••••••"
}
```

Response (`200 OK`):

```json
{
  "user": {
    "id": "usr_01J...",
    "name": "Club Coordinator",
    "email": "officer@csec-astu.org",
    "role": "officer"
  }
}
```

Security requirements:
- Rate-limit `/auth/login` (e.g., 5 attempts per 15 minutes per IP).
- Hash passwords with `Argon2id` or `bcrypt`.

---

## 3. Events API

Replaces `localStorage` persistence in `src/data/events.ts`.

### Data Model (`ClubEvent`)

```json
{
  "id": "evt_01J...",
  "title": "Systems Architecture & Cloud Clinic",
  "kind": "upcoming",
  "label": "WORKSHOP",
  "date": "2027-02-14",
  "dateLabel": "14 February 2027",
  "place": "ASTU LAB",
  "summary": "Practical technical session led by division mentors covering backend architecture, deployment reliability, and team code review standards.",
  "image": "https://cdn.csec-astu.org/events/evt_01J.webp",
  "visible": true,
  "sortOrder": 0,
  "createdAt": "2026-12-31T08:00:00Z",
  "updatedAt": "2026-12-31T08:00:00Z"
}
```

Field constraints:
- `kind`: `"upcoming" | "past"`
- `label`: `"WORKSHOP" | "HACKATHON" | "CONTEST" | "TRAINING" | "TALK" | "GATHERING"`
- `date`: ISO `"YYYY-MM-DD"` or `""` (server derives `dateLabel`, defaulting to `"Schedule TBA"` when empty)
- `image`: HTTPS URL or `null`
- `visible`: boolean

### Endpoints

| Method | Endpoint | Access | Query / Body | Description |
| --- | --- | --- | --- | --- |
| `GET` | `/events` | Public | `?kind=upcoming\|past` | List **visible** events ordered by `sortOrder ASC` |
| `GET` | `/admin/events` | Admin | `?kind=&visible=&q=` | List all events (including hidden) with search |
| `POST` | `/admin/events` | Admin | Event payload | Create a new event (`201 Created`) |
| `PATCH` | `/admin/events/:id` | Admin | Partial event fields | Update fields or toggle `visible` |
| `DELETE` | `/admin/events/:id` | Admin | — | Delete an event (`204 No Content`) |
| `PUT` | `/admin/events/reorder` | Admin | `{ "orderedIds": ["evt_1", "evt_2"] }` | Persist ↑ / ↓ order from Admin Studio |
| `POST` | `/admin/events/import` | Admin | `{ "events": [ ... ] }` | Bulk import/upsert from JSON backup |

---

## 4. Projects API

Replaces `localStorage` persistence in `src/data/projects.ts`.

### Data Model (`ClubProject`)

```json
{
  "id": "prj_01J...",
  "title": "colleges.astu.edu.et",
  "division": "Development",
  "status": "LIVE UNIVERSITY PLATFORM",
  "summary": "Unified academic portal engineered for Adama Science and Technology University, giving prospective students, faculty, and departments fast access to college programs and institutional directories.",
  "stack": ["TypeScript", "React", "Next.js", "University Infrastructure"],
  "href": "https://colleges.astu.edu.et",
  "linkLabel": "Visit Live Platform",
  "featured": true,
  "image": "https://cdn.csec-astu.org/projects/colleges.webp",
  "visible": true,
  "sortOrder": 0,
  "createdAt": "2026-12-31T08:00:00Z",
  "updatedAt": "2026-12-31T08:00:00Z"
}
```

Field constraints:
- `division`: `"Development" | "Competitive Programming" | "Cybersecurity" | "AI and Data" | "Design and Media"`
- `href`: valid `https://` URL or `null`
- `stack`: string array (max 10 tags)

### Endpoints

| Method | Endpoint | Access | Query / Body | Description |
| --- | --- | --- | --- | --- |
| `GET` | `/projects` | Public | `?division=` | List **visible** projects ordered by `featured DESC, sortOrder ASC` |
| `GET` | `/admin/projects` | Admin | `?division=&visible=&q=` | List all projects (including hidden) |
| `POST` | `/admin/projects` | Admin | Project payload | Create a new project (`201 Created`) |
| `PATCH` | `/admin/projects/:id` | Admin | Partial project fields | Update summary, stack, URL, `featured`, or `visible` |
| `DELETE` | `/admin/projects/:id` | Admin | — | Delete a project (`204 No Content`) |
| `POST` | `/admin/projects/import` | Admin | `{ "projects": [ ... ] }` | Bulk import/upsert from JSON backup |

---

## 5. Media Uploads

Replaces browser-side Base64 canvas storage in `src/pages/AdminPage.tsx`.

| Method | Endpoint | Access | Request | Description |
| --- | --- | --- | --- | --- |
| `POST` | `/admin/uploads` | Admin | `multipart/form-data` (`file`, `folder=events\|projects`) | Validate image (`jpeg`/`png`/`webp`, ≤ 5 MB), resize (max 1400px), store in S3 / Cloudflare R2 / Cloudinary |

Response (`201 Created`):

```json
{
  "url": "https://cdn.csec-astu.org/events/2027-01-workshop.webp",
  "width": 1200,
  "height": 800,
  "sizeBytes": 114200
}
```

---

## 6. Partnership Inquiries

Replaces the `mailto:` / clipboard flow in `src/components/PartnerDialog.tsx`.

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/inquiries` | Public | Save inquiry and notify club leadership (rate-limited: 5 requests / hour per IP) |
| `GET` | `/admin/inquiries` | Admin | List company inquiries (`?status=new\|contacted\|archived`) |
| `PATCH` | `/admin/inquiries/:id` | Admin | Update inquiry `status` or `internalNotes` |

### `POST /inquiries`

Request:

```json
{
  "name": "Abebe Kebede",
  "organization": "Acme Labs",
  "email": "abebe@acmelabs.com",
  "interest": "Mentor a division",
  "note": "Interested in mentoring the Development division next semester.",
  "website": ""
}
```

> Include a hidden `website` honeypot field on the frontend; reject silently if non-empty.

Response (`201 Created`):

```json
{
  "id": "inq_01J...",
  "status": "new",
  "createdAt": "2026-12-31T18:30:00Z"
}
```

---

## 7. Health Check

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | Returns `{ "status": "ok", "db": "connected" }` |

---

## 8. Suggested PostgreSQL Schema

```sql
CREATE TABLE users (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'officer',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE events (
  id          TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  kind        TEXT NOT NULL CHECK (kind IN ('upcoming', 'past')),
  label       TEXT NOT NULL,
  date        TEXT NOT NULL DEFAULT '',
  date_label  TEXT NOT NULL,
  place       TEXT NOT NULL DEFAULT '',
  summary     TEXT NOT NULL DEFAULT '',
  image_url   TEXT,
  visible     BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE projects (
  id          TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  division    TEXT NOT NULL,
  status      TEXT NOT NULL,
  summary     TEXT NOT NULL DEFAULT '',
  stack       TEXT[] NOT NULL DEFAULT '{}',
  href        TEXT,
  link_label  TEXT,
  featured    BOOLEAN NOT NULL DEFAULT FALSE,
  image_url   TEXT,
  visible     BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE inquiries (
  id             TEXT PRIMARY KEY,
  name           TEXT NOT NULL,
  organization   TEXT NOT NULL,
  email          TEXT,
  interest       TEXT NOT NULL,
  note           TEXT NOT NULL DEFAULT '',
  status         TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'archived')),
  internal_notes TEXT NOT NULL DEFAULT '',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## 9. Frontend-to-Backend Integration Map

When the backend is deployed, only **4 files** in the frontend need updating:

1. `src/data/events.ts` — replace `localStorage` calls with `GET /events` and `/admin/events`.
2. `src/data/projects.ts` — replace `localStorage` calls with `GET /projects` and `/admin/projects`.
3. `src/components/PartnerDialog.tsx` — submit to `POST /inquiries` (keeping Copy / Email as fallback).
4. `src/pages/AdminPage.tsx` — replace `DEMO_CODE` with `POST /auth/login` + `GET /auth/me`, and replace `readPhoto()` with `POST /admin/uploads`.
