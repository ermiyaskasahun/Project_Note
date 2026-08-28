# Profile Notes API — Step 1 (Skeleton)

Teaching backend built **step by step**. This step: Express + MongoDB + Mongoose only.

Later steps will add Zod, JWT auth, email verification, file uploads, Cloudinary, password reset, and AI.

---

## Prerequisites

- Node.js installed
- MongoDB **local** or **MongoDB Atlas** free cluster
- Postman (optional, for testing)

---

## Setup

### 1. Install dependencies

```powershell
cd profile-notes-api
npm install
```

### 2. Environment file

```powershell
copy .env.example .env
```

Edit `.env` and set `MONGODB_URI`:

**Local MongoDB:**

```env
MONGODB_URI=mongodb://127.0.0.1:27017/profile_notes
```

**MongoDB Atlas:**

```env
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/profile_notes?retryWrites=true&w=majority
```

### 3. Run the server

```powershell
npm run dev
```

Server runs on **http://localhost:4002**

### 4. Test health check

Open in browser or Postman:

```
GET http://localhost:4002/health
```

Expected response:

```json
{
  "status": "ok",
  "database": "mongodb",
  "orm": "mongoose"
}
```

---

## Folder structure

```
profile-notes-api/
├── src/
│   ├── server.js       ← Start server + connect MongoDB
│   ├── app.js          ← Express app + routes
│   ├── config/         ← Env settings (port, Mongo URI)
│   ├── lib/            ← mongoose.js connection
│   ├── routes/         ← (Step 2+)
│   ├── controllers/    ← (Step 2+)
│   ├── services/       ← (Step 2+)
│   └── middleware/     ← (Step 2+)
├── .env.example
├── .gitignore
└── package.json
```

---

## What each file does

| File | Purpose |
|------|---------|
| `src/config/index.js` | Loads `.env`, exports port and MongoDB URI |
| `src/lib/mongoose.js` | Connects to MongoDB with Mongoose |
| `src/app.js` | Express setup + `/health` route |
| `src/server.js` | Connect DB, then listen on port 4002 |

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `MONGODB_URI is missing` | Create `.env` from `.env.example` |
| Atlas auth failed | Check username/password; URL-encode special chars in password |
| Local connection refused | Start MongoDB service or use Atlas |
| Port in use | Change `PORT` in `.env` |

---

## Step 2 — Register with Zod (current)

**POST** `http://localhost:4002/api/auth/register`

Body (JSON):

```json
{
  "name": "Sam",
  "email": "sam@test.com",
  "password": "password123"
}
```

Success **201:**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "...",
      "name": "Sam",
      "email": "sam@test.com"
    }
  }
}
```

Validation error **400** — invalid email or short password.  
Duplicate email **409**.

---

## Step 4 — Email verification with Nodemailer (current)

On **register**, the API sends a verification email. **Login** works only after verify.

### Get free Ethereal SMTP (development)

1. Open [https://ethereal.email/](https://ethereal.email/)
2. Click **Create Ethereal Account**
3. Copy the SMTP credentials shown (host, port, user, pass)
4. Add them to your `.env`:

```env
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=your-ethereal-user@ethereal.email
SMTP_PASS=your-ethereal-password
APP_URL=http://localhost:4002
```

5. After register, open [https://ethereal.email/messages](https://ethereal.email/messages) and log in with the **same** Ethereal user/pass to read the email and click the verify link.

### Flow

```
POST /api/auth/register  →  email sent with verify link
GET  /api/auth/verify-email?token=...  →  emailVerified = true
POST /api/auth/login  →  accessToken (now works)
GET  /api/auth/me  →  profile (Bearer token)
```

**Verify URL example:**

```
GET http://localhost:4002/api/auth/verify-email?token=PASTE_TOKEN_FROM_EMAIL
```

---

## Step 5 — Notes CRUD + Zod (current)

All note routes require **Bearer accessToken** (login first).

| Method | Path | Body |
|--------|------|------|
| GET | `/api/notes` | — list my notes |
| POST | `/api/notes` | `{ "title": "...", "content": "..." }` |
| GET | `/api/notes/:id` | — one note (owner only) |
| PUT | `/api/notes/:id` | `{ "title": "..." }` or `{ "content": "..." }` |
| DELETE | `/api/notes/:id` | — delete |

Postman header for all note requests:

```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

---

## Step 6 — Avatar upload (Multer + Cloudinary) (current)

1. Create free account at [https://cloudinary.com/](https://cloudinary.com/)
2. Dashboard → copy **Cloud name**, **API Key**, **API Secret** into `.env`

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

| Method | Path | Body |
|--------|------|------|
| POST | `/api/users/avatar` | form-data, key `avatar`, type **File** |
| GET | `/api/users/me` | — profile with `avatarUrl` |

Header: `Authorization: Bearer YOUR_ACCESS_TOKEN`

---

## Step 7 — Password reset (current)

| Method | Path | Body |
|--------|------|------|
| POST | `/api/auth/forgot-password` | `{ "email": "user@test.com" }` |
| POST | `/api/auth/reset-password` | `{ "token": "...", "password": "newpass123" }` |

**Forgot password** always returns **200** with the same message (does not reveal if email exists):

```json
{
  "success": true,
  "data": {
    "message": "If that email is registered, a password reset link has been sent."
  }
}
```

Check **Ethereal** for the reset token, then POST to `/api/auth/reset-password`.

Rate limit: **3 forgot-password requests per 15 minutes** per IP.

---

## Step 8 — AI summarize note (OpenAI / Gemini) (current)

Add to `.env` (OpenAI default):

```env
AI_PROVIDER=openai
OPENAI_API_KEY=sk-your-key-here
```

Or Gemini:

```env
AI_PROVIDER=gemini
GEMINI_API_KEY=your-key
```

```
POST http://localhost:4002/api/notes/NOTE_ID/summarize
Authorization: Bearer YOUR_ACCESS_TOKEN
```

Full guide: **[docs/TEACHING-GUIDE.md](docs/TEACHING-GUIDE.md)**

---

## Project complete

All 8 teaching steps implemented.
