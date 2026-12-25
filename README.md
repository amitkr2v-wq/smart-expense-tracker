# Smart Expense Tracker

A React expense tracker with category charts, month filtering, browser-local persistence and PDF reports.

## Run
Requires Node.js 18+.
```bash
npm install
npm run dev
```
Open the local Vite URL.

## Features
- Add and delete expenses
- Categorize expenses
- Filter by month
- Category pie chart using Chart.js
- Export the selected month's transactions to PDF

## Data
Expenses are stored in `localStorage` in the current browser. This is a front-end learning project, not a secure multi-user finance system. Avoid entering sensitive financial information. A production version should use authenticated accounts, a secure backend, backups and access controls.
