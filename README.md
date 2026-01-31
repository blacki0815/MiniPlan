# Ministrant Planner

## Description

The **Ministrant Planner** is a web-based scheduling system for altar servers.
It collects availability and preference data via a website and automatically generates a duty schedule based on defined constraints.

The application is built with **Next.js** and deployed on **Vercel**.

---

## Core Functionality

- Collection of availability data via web interface
- Support for scheduling preferences:
  - Saturday / Sunday services
  - Vacation periods
  - Preferred friends to serve with
- Automatic generation of a duty schedule considering:
  - Availability
  - Day preferences
  - Absences and vacations
- Focus on fairness and automation

---

## Tech Stack

- **Framework:** Next.js (bootstrapped with `create-next-app`)
- **Languages:**
  - TypeScript
  - JavaScript
  - CSS
- **Deployment:** Vercel

---

## Getting Started

First, install dependencies and run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
````

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

You can start editing the main page here:

```text
app/page.tsx
```

Changes will be applied automatically during development.



## Fonts

This project uses `next/font` to automatically optimize and load **Geist**, a font family by Vercel.



## Deployment

The recommended way to deploy this project is via **Vercel**:

1. Push the repository to GitHub
2. Import the project into Vercel
3. Configure environment variables if required
4. Deploy



## Future Improvements

* Improved scheduling and optimization algorithms
* Admin dashboard for manual adjustments
* Export schedules as PDF or Excel
* User authentication
* Notification system for new schedules



## License
