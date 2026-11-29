# English Learning Tracker

A responsive, dependency-free teaching dashboard for English placement tests.

## Features

- 30-minute assessment: Speaking Interview (30), Listening (25), Language Foundation (15), Situational Speaking (30).
- Classroom scripts, teacher-only answer keys, scoring rubrics and notes.
- Automatic scoring, student assessment history, CSV export, and JSON backup/restore.
- Local-first: data stays on the current browser/device. No login or cloud database.

## Deploy

1. Visit **Settings → Pages** in this GitHub repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Set branch to **main** and folder to **/(root)**, then click **Save**.
4. Once GitHub Pages shows the published link, open that link. It will typically be under the account's `github.io` domain.

No npm install or build step required.

## Data privacy and backups

GitHub Pages only serves the public app code. Student names, scores, and notes are saved in the browser's `localStorage` on this device, **not** in the repository. After every teaching session, go to **Backup & Data → Download JSON backup**. Keep the backup in a private location. Clear browser storage only after verifying your backup. Data will not sync automatically between browsers or devices.

The score is for formative teaching assessment only, not an official CEFR certification.
