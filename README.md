# Resume Analyzer

A full-stack tool that parses PDF, DOC, and DOCX resumes, scores resume quality, and compares skills against current job postings when a job-data provider is available.

## Requirements

- Node.js 20.19+ and npm
- MongoDB (local or hosted) for account features
- SMTP credentials to deliver password-reset emails

## Setup

1. Install all dependencies from the repository root:

   ```bash
   npm install
   npm install --prefix frontend
   npm install --prefix backend
   ```

2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI` and a long random `JWT_SECRET`. Configure the SMTP values to enable password reset email delivery. Add `RAPIDAPI_KEY` to query JSearch; `SERPAPI_KEY` is optional. Without provider credentials or network access, matching uses the built-in role skill profiles and clearly labels that fallback.

3. Copy `frontend/.env.example` to `frontend/.env` only if you need to override the default API URL. Vite proxies `/api` to the local backend by default.

4. Start both applications:

   ```bash
   npm run dev
   ```

   The frontend runs at <http://localhost:5173> and the API at <http://localhost:5000>.

## Useful commands

| Command | Description |
| --- | --- |
| `npm run dev` | Run frontend and backend together |
| `npm run build` | Create the frontend production build |
| `npm run lint` | Lint the frontend |
| `npm start` | Start the backend in production mode |

The guest analyzer endpoint is `POST /api/analysis` with multipart fields `resume` (PDF, DOC, or DOCX) and `jobDescription`. Authenticated resume upload is `POST /api/resumes/upload` with multipart fields `resume` and required `jobRole`; list, detail, and delete routes are `GET /api/resumes`, `GET /api/resumes/:id`, and `DELETE /api/resumes/:id`. Account endpoints are under `/api/auth`; send JWTs as `Authorization: Bearer <token>`. Profile changes use `PATCH /api/auth/profile` and password changes use `PATCH /api/auth/change-password`. Reset emails link to `/reset-password/:token`; the reset endpoint accepts `{ "password" }` at `POST /api/auth/reset-password/:token`.

Saved resume records include extracted text, parsed profile data, a 0–10 quality score, category feedback, and suggestions. The original uploaded file is removed after extraction.

## Environment variables

See `backend/.env.example` and `frontend/.env.example` for complete templates. Never commit real environment files, SMTP credentials, or JWT secrets.

## GitHub

The repository ignores dependencies, build output, uploads, and environment files. Initialize version control with `git init`, then review the staged files before the first commit.