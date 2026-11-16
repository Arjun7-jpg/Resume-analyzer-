# Local Production-Readiness Test Flow

## 1. Configure and start locally

- Confirm Node.js 20.19+ and MongoDB Atlas network access are available.
- Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, a strong `JWT_SECRET`, SMTP settings if password reset is being tested, and `OPENAI_API_KEY` if live bullet generation is desired.
- Copy `frontend/.env.example` to `frontend/.env` only when overriding the default API base URL.
- Run `npm install`, `npm install --prefix backend`, and `npm install --prefix frontend` from the repository root.
- Run `npm run dev`; verify the frontend loads and `GET http://localhost:5000/api/health` returns `{ "status": "ok" }`.

## 2. Authentication and protected pages

- Register an account, sign out, then sign in again and verify the dashboard displays the account name.
- Open `/career-path` while signed in; sign out and verify `/career-path` redirects to login.
- Submit invalid login details and verify a readable error toast is shown.
- Use Forgot Password and Reset Password with working SMTP credentials, or verify the missing/invalid token message.

## 3. Career path and course recommendations

- In Career Path Analyzer, select Technology and Frontend Developer; verify the role dropdown updates when changing categories.
- Upload a valid text-based PDF or DOCX under 5 MB and verify file name/size appear.
- Try a TXT file and a file over 5 MB; each should be rejected with a clear message.
- Analyze the resume and verify the score, matched skills, critical gaps, preferred gaps, ranked courses, ratings, platform badges, and Enroll Now links.
- Verify the required-skills radar shows cyan job requirements and magenta resume coverage, and remains inside the card at a narrow viewport.
- For a missing skill, click Generate Bullet Point, verify the generated text appears in a copyable box, and copy it successfully.
- Repeat with an empty/scanned resume and verify a readable parser error instead of a blank result.
- Confirm the course ordering is platform rank first, then rating, and no course is recommended for a skill that is not missing.

## 4. AI bullet rewriter

- With `OPENAI_API_KEY` configured, generate a bullet beside a missing skill and verify it uses only the supplied experience facts.
- Check that unsupported metrics remain explicit placeholders rather than invented accomplishments.
- Copy the generated bullet and paste it into a text editor.
- Temporarily unset `OPENAI_API_KEY` and verify the endpoint returns the template fallback with editable metric placeholders.
- Submit an empty skill and verify the endpoint returns HTTP 400; submit without a bearer token and verify HTTP 401.

## 5. Existing analyzer and data management

- Test `/analyze` with a valid JD and resume, then verify matched terms, missing skills, soft-skill gaps, score, and recommendations.
- Test a JD shorter than 50 characters and an invalid file type; verify clear validation messages.
- Upload a resume from `/upload`, open `/resumes`, inspect the saved detail, delete it, and verify it is removed from the list.
- Update profile name, change password, and verify settings actions remain responsive.

## 6. Pre-deployment checks

- Run `npm run build`, `npm run lint`, and `npm audit --omit=dev --prefix backend`.
- Verify `backend/.env` is ignored with `git check-ignore backend/.env`; never stage `.env` files or real credentials.
- In Render, set MongoDB, JWT, frontend origin, OpenAI, and any SMTP/job-provider variables used by the deployment.
- In Vercel, set `VITE_API_URL` to the Render API origin ending in `/api`, then test login, direct-route refresh, upload, and analysis on the deployed domains.