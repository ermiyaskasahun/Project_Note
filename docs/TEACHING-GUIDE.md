# Profile Notes API — Full Teaching Guide (Steps 1–8)

Step-by-step backend project: Express + MongoDB + auth + files + email + AI.

**Port:** `4002`

---

## Step 1 — Skeleton + MongoDB

**Learn:** Express structure, Mongoose connection, `.env`

| File | Role |
|------|------|
| `src/server.js` | Start app + connect DB |
| `src/app.js` | Express + middleware |
| `src/lib/mongoose.js` | MongoDB connection |
| `src/config/index.js` | Environment variables |

**Test:** `GET /health`

---

## Step 2 — Register + Zod

**Learn:** Request validation before database, bcrypt hashing

| File | Role |
|------|------|
| `src/validators/auth.schema.js` | Zod rules |
| `src/middleware/validate.js` | Runs Zod on `req.body` |
| `src/models/User.js` | User document shape |
| `src/services/authService.js` | `User.create()` |

**Flow:** Postman → Zod → bcrypt → MongoDB

**Test:** `POST /api/auth/register`

---

## Step 3 — Login + JWT + Security

**Learn:** JWT tokens, helmet, rate limiting, protected routes

| File | Role |
|------|------|
| `src/utils/jwt.js` | Sign / verify tokens |
| `src/middleware/auth.js` | `requireAuth` Bearer check |
| `src/middleware/rateLimit.js` | Login brute-force protection |

**Test:** Login → copy `accessToken` → `GET /api/auth/me`

---

## Step 4 — Email verification (Nodemailer + Ethereal)

**Learn:** Send email from backend, token + hash + expiry

| File | Role |
|------|------|
| `src/lib/mailer.js` | Nodemailer SMTP |
| `src/utils/tokens.js` | Generate + hash secrets |

**Dev email:** [ethereal.email](https://ethereal.email) — emails do not go to real Gmail

**Test:** Register → Ethereal inbox → verify link → login works

---

## Step 5 — Notes CRUD + Zod

**Learn:** Owner-scoped data (`userId`), second Zod schema

**Test:** Create/list/update/delete notes with Bearer token

---

## Step 6 — Multer + Cloudinary (avatar)

**Learn:** File upload (`multipart/form-data`), cloud storage URL in DB

| File | Role |
|------|------|
| `src/middleware/upload.js` | Multer memory buffer |
| `src/lib/cloudinary.js` | Upload image, get URL |

**Test:** Postman form-data `avatar` file → `GET /api/users/me`

---

## Step 7 — Password reset

**Learn:** Security — same response for unknown emails, one-time tokens

**Test:** forgot-password → Ethereal → reset-password → login with new password

---

## Step 8 — AI summarize (OpenAI / Gemini)

**Learn:** Call external AI from backend only; rate limit; API keys in `.env`

| File | Role |
|------|------|
| `src/config/ai.js` | Provider + keys |
| `src/lib/ai.js` | `summarize(text)` |

### Setup OpenAI (default)

```env
AI_PROVIDER=openai
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4o-mini
```

Get key: [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### Switch to Gemini

```env
AI_PROVIDER=gemini
GEMINI_API_KEY=your-gemini-key
GEMINI_MODEL=gemini-3.6-flash
```

Get key: [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey)

### Test

```
POST /api/notes/NOTE_ID/summarize
Authorization: Bearer YOUR_TOKEN
```

Response:

```json
{
  "success": true,
  "data": {
    "noteId": "...",
    "title": "...",
    "summary": "...",
    "provider": "openai"
  }
}
```

**Rules:**
- Only note **owner** can summarize
- Max note content: **2000** characters
- Rate limit: **10 requests / hour / IP**

---

## All topics covered

| Topic | Step |
|-------|------|
| Express + MongoDB | 1 |
| Zod validation | 2, 5 |
| JWT + security (helmet, rate limit) | 3, 7, 8 |
| Nodemailer + email verify | 4 |
| Multer + Cloudinary | 6 |
| Password reset | 7 |
| OpenAI / Gemini | 8 |

---

## Suggested class demo order

1. Register + verify email + login  
2. Create a note  
3. AI summarize the note  
4. Upload avatar  
5. Forgot / reset password  
6. Show MongoDB Compass collections: `users`, `notes`
