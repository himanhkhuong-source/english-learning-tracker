# Secure AI Grading Setup — Mạnh Khương’s Workspace

## What's available now

Open **[AI Grading Studio](../../ai-grading.html)** using the link in the website header (or visit the published site's `/ai-grading.html`).

- **Multiple Choice**: deterministic scoring with the answer key; runs directly in the browser and does not need AI.
- **Grammar**: deterministic short-answer checks, after normalization of case, extra spacing and ending punctuation. This works for exact/accepted responses only. It does **not** reliably evaluate every valid paraphrase.
- **Writing**: sends a writing prompt and a learner response to an authenticated Supabase Edge Function. Only a teacher approved in the database can request an AI draft grade. The 10-point rubric is: Task 4, Grammar 3, Vocabulary 2, Coherence 1.
- **Teacher review**: AI provides a suggested score, corrections, next-practice items; the teacher reviews and can adjust the final grade. Graded report downloads as JSON for now.

The Writing AI service is **not active** until the steps below have been completed. The GitHub Pages website remains a public static app.

## 1. Create your Supabase project

1. Visit <https://supabase.com/dashboard> and create a project.
2. In **Project Settings → API**, find:
   - Project URL, e.g. `https://PROJECT.supabase.co`
   - Publishable key (or legacy `anon` key). This may be placed in browser code.
3. **Never** place an OpenAI API key, Supabase service_role key, or a Supabase secret key in a GitHub repository or frontend.

## 2. Configure teacher authentication

1. In **Authentication → Users**, add/invite the teacher account and complete the sign-in setup securely. Disable open public sign-up if you don't want others creating accounts.
2. Open **SQL Editor** and execute `supabase/migrations/20261129_teacher_access.sql`.
3. Find your user UUID in **Authentication → Users**.
4. Execute the following in SQL Editor using your *own actual* UUID:
   ```sql
   insert into public.teacher_access (user_id)
   values ('YOUR-TEACHER-AUTH-USER-UUID')
   on conflict (user_id) do nothing;
   ```
5. No students should be added to `teacher_access`. The policy allows authenticated teachers to read their own entry, not to add themselves.

## 3. Create an OpenAI API key and set secure secrets

Create your API key in <https://platform.openai.com/api-keys>. Configure account spending alerts and limits where available. The API is billed separately from ChatGPT subscriptions.

On your computer with the Supabase CLI installed:

```bash
supabase login
supabase link --project-ref YOUR_SUPABASE_PROJECT_REF
supabase secrets set OPENAI_API_KEY="YOUR_OPENAI_SECRET_KEY"
supabase secrets set SITE_ORIGIN="https://himanhkhuong-source.github.io"
supabase secrets set OPENAI_GRADING_MODEL="gpt-5-mini"
```

For additional protection, consider server-side per-user request quotas and cost monitoring before use at scale.

## 4. Deploy the Edge Function

From the cloned repository folder, run:

```bash
supabase functions deploy grade-writing
```

Do not disable JWT verification for this user-facing function. This function uses `withSupabase({ auth: "user" })` to validate the signed-in user's token and then checks `teacher_access` under Row Level Security. Cross-origin requests are restricted to the provided GitHub Pages origin. CORS is not an authentication mechanism.

If your Supabase project uses a different custom domain/origin, update `SITE_ORIGIN` to the exact origin (scheme + hostname, **no trailing slash or path**).

## 5. Connect the website

1. Deploy the updated GitHub Pages files.
2. Open `https://himanhkhuong-source.github.io/english-learning-tracker/ai-grading.html`.
3. Go to **Writing + AI → Kết nối Supabase**.
4. Paste your Supabase Project URL and **publishable/anon** key only.
5. Save configuration; log in with the teacher account from step 2.
6. Paste a writing task and sample student response; click **AI đánh giá bản nháp**.
7. Review the suggestions and click **Download teacher-reviewed feedback**.

## What remains before a full LMS

This version is an **AI-grading prototype**, not a student-submission portal with shared records. Objective questions are created and graded on the teacher's device, rather than sent to a separate student dashboard. A teacher must paste submitted writing into the AI grading form. Results currently download as JSON; they do **not** automatically save to the shared student profile.

A production version will need: real separate student/teacher authentication, submissions and rubric database tables with strict RLS, server-side throttling and cost caps, teacher approval workflow, encrypted/safe handling of student information, and audit trails. Avoid sending sensitive/identifying student data to the AI model without appropriate notice and permission.

## Troubleshooting

- **Sign-in required**: sign in with Supabase Auth and try again.
- **Teacher access required**: your Auth user UUID isn't in `teacher_access`.
- **Server has no OpenAI API key**: `OPENAI_API_KEY` wasn't configured in Supabase secrets.
- **AI provider unavailable**: verify API billing, model access, function logs, and usage limits.
- **Failed to send request**: check function deployment, permitted `SITE_ORIGIN`, browser console, and Supabase project URL.
