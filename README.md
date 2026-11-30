# Mạnh Khương’s Workspace — English Learning Tracker

A lightweight, responsive English tutoring workspace hosted as a static GitHub Pages site.

## Included in this version

- **Teacher Dashboard** with placement assessment scoring and student assessment history.
- **Editable Calendar** for lessons, tests, homework deadlines and other events.
- **Lesson Management** with numbered sessions (Buổi 1, Buổi 2, …), learning goals and status.
- **Assignments** for creating homework prompts, and a **student preview** for drafting answers.
- **Submission handoff**: learners can download their response as a JSON file and send it directly to the teacher; the teacher can import that JSON file under Assignments.
- **Backup & Data** with CSV export and JSON backup/restore of records, calendar, lessons, assignments, and imported submissions.

## Critical limitations

**This is a local-first prototype, not a synchronized learning management system.** GitHub Pages hosts only the public HTML/JavaScript, without a backend or database. Browser data stays on that particular device/browser. Creating an assignment or calendar event in the teacher view **does not make it appear on the learner's device**. The Teacher/Student toggle is only a UI preview and **does not provide authentication, roles, access control, or student data security**. Do not use this public website to store real student personal information across shared devices. Avoid using identifiable/sensitive student data until a secure backend, authentication and appropriate access rules are implemented.

For now, use this version to plan lessons and score placement tests privately on a trusted device, and export JSON backups after each session.

## GitHub Pages deployment

Open **Settings → Pages** for this repo. Set **Source → Deploy from a branch**, **main**, **/(root)**, and save. Once deployed, the static site is served at the GitHub Pages URL shown by GitHub.

No build tools required.

## Next production step

Add a proper authenticated database-backed service, separate teacher and student accounts, authorization rules, shared lesson/calendar/assignment data, and safe submissions/storage. This requires additional service configuration, not GitHub Pages alone.

## Vy’s Learning Roadmap (Month 01)

Open `vy-roadmap.html` from the website navigation. This customized 12-session plan contains the 30 November 2026 placement-test baseline (48/70 assessed; the situational section was not scored), weekly learning outcomes, homework, and progress checklists. Lesson statuses, teacher notes, and weekly reviews are local to the current browser; export the JSON backup to retain them. The site and the baseline test summary are publicly readable because GitHub Pages is public. Do not store sensitive student details in comments. A private, synchronized student portal requires Supabase tables, RLS and authenticated access.
