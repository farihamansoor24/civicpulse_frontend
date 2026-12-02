# CivicPulse — Civic Issue & Maintenance Board

A full-stack web application built to help residents report neighborhood maintenance issues and enable maintenance administrators to triage, update, and resolve tickets efficiently.

## Key Features

* **Role-Based Access & Workflows**
  * **Citizens:** Submit neighborhood issues, upvote urgent reports, edit their own submissions, and manage their profile.
  * **Maintenance Admins:** Review and update issue triage statuses, manage priority/resolution workflows, and remove spam or duplicate reports.
* **Authentication & Account Flows**
  * Login, Sign Up, Profile management (`/profile`), Forgot Password (`/forgot-password`), and Reset Password (`/reset-password` & `/reset-password/:token`).
* **Interactive Dashboard & UI**
  * Shared `/dashboard` view with issue board, category/severity filters, create/edit modal, dark-slate and amber visual styling, and GSAP entrance/card animations.

## Tech Stack

* **Frontend:** React.js, Vite, Tailwind CSS, GSAP, Axios, React Router
* **Backend:** Node.js, Express.js (MVC architecture with ES Modules), Mongoose, MongoDB Atlas

## Demo & Test Credentials



| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Maintenance Admin** | `admin@civicpulse.com` | `admin123` | Update issue statuses, manage tickets, delete invalid/duplicate reports |
| **Citizen** | fariha.mansoor24@gmail.com | 12345678 | Create issues, edit own issues, upvote issues, edit own profile |


