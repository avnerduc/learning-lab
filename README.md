# When memory does the math

An eight-part interactive course on AI accelerator architecture, centered on compute-in-memory. No build step or framework. Includes 32 chapter questions, a separate 40-question final exam, optional spaced repetition, visual labs, and an instructor dashboard.

## Run locally

```sh
python -m http.server 8000
```

Open http://localhost:8000. The course runs without a backend. Progress is stored locally when browser storage is available. Use a stable browser origin to retain it. The separate single-file preview is also usable offline, subject to browser local-storage behavior.

## Deploy with shared progress

1. The dedicated `learning-lab` Supabase project and schema already exist. Do not rerun `schema.sql` there. For a different new project, apply the schema once.
2. Create your instructor email/password account in Supabase Authentication > Users. Disable public signups for this dedicated project. Use a strong unique password.
3. `config.js` is already configured for learning-lab using its public publishable key. Never include a service-role or secret key.
4. In Settings > Pages, publish from the main branch root. The static site is public; student progress is not. Use HTTPS. You can alternatively serve the same files from any HTTPS static host.
5. Open `dashboard.html` on the deployed site, sign in, and create a learner invitation. Copy the generated private link immediately; it cannot be recovered from its stored hash. Send it directly to the learner. She can opt into sharing submitted answers, quiz scores, exam scores, and review statistics, or study privately. Do not publish invitation URLs.
6. Verify with a test invitation that scores sync, an unauthenticated request cannot read the table, a different instructor cannot see your learners, and revoking/deleting an invite prevents subsequent sync. Database-role tests passed for save/load, owner isolation and revocation; anonymous table reads are denied and the security advisor returned no findings. Hosted browser/API verification remains required before real use.

## Optional spaced repetition

A chapter quiz creates a schedule for each of its four questions. Correct due recall progresses through 1, 3, 7, 14, 30, 60 and 90 days, then repeats at 90 days; incorrect recall resets to a 10-minute interval. Early correct recall does not advance the schedule. Learners may ignore or postpone review indefinitely; nothing is locked. A review calendar event can be exported manually. No automatic email/push reminders. The exam is always available and has its own score breakdown; chapter questions form the review pool.

## Privacy and limitations

Sharing defaults off. Invitation links are bearer credentials; anyone with the link can read/write that invitation's shared report. The token is stored only as a SHA-256 hash server-side. Instructor accounts are authenticated and restricted by row-level security. Unchecking consent stops future sync, but does not delete previously shared data. The instructor can revoke links and delete records. There is no passive activity tracking. The dashboard reports latest submissions rather than full attempt history. Scores are computed client-side, not tamper-proof; suitable for informal education, not certification. Local-only results are device/browser specific. Remote sync requires internet and a configured project.

## Files

- `index.html`, `course.js`, `content.js`: course, labs, quizzes, exam
- `repetition.js`: review scheduler
- `dashboard.html`: instructor invitation and results UI
- `config.js`: Supabase connection (database migration already applied; schema is in the separately supplied deployment archive)
- `visual-lab.html`: original visual lesson; Manim source is in the separately supplied archive.

## Validation

JavaScript syntax checks, question-bank shape and counts, and review scheduler unit checks passed. A headless Chromium DOM smoke test exercised chapter quizzes, all chapter navigation, review interaction and a 40-question exam with no page errors. Browser navigation was blocked in the sandbox, so tests used embedded scripts; actual hosted navigation, persistent browser storage and end-to-end Supabase HTTP integration remain to be tested.