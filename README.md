# Project title — Frontend

> DCIT 323 group project · Group **G_27_** · replace everything in _italics_ and delete these quoted notes when you're done.

Choply is a food-delivery web app for students around Legon. Browse restaurants, check what's available on the menu, add food to your cart, place an order and track it to your hall.

**Live site:**  _coming soon_
**Backend repo:**https://github.com/DCIT323-MULTIMEDIA-AND-WEB-DESIGN-26-27/dcit323-project-g27-backend
**Backend API (live):** _coming soon_


## Team

| Name | Student ID | What I worked on |
| ---- | ---------- | ---------------- |
| Wendy (team lead) | 22392509 | Base setup (styles, layout, routing, shared components), cart and checkout pages |
| Roland | 22307097 | Log in, sign up and profile pages |
| Joseph | 22398083 | Home and restaurant discovery pages |
| Marcia | 22306513 | Restaurant menu page and menu availability manager |
| Anobea | 22376230 | Order tracking, ratings and reviews pages |

## Tech stack

React + TypeScript (Vite), Tailwind CSS v4, React Router.

## Getting started

> These steps are marked. Test them on a fresh clone before the deadline.

```bash
git clone https://github.com/DCIT323-MULTIMEDIA-AND-WEB-DESIGN-26-27/dcit323-project-g27-frontend.git
cd dcit323-project-g27-frontend
npm install
cp .env.example .env   # on Windows: copy .env.example .env — then set VITE_API_URL 
npm run dev
```

## Environment variables

> Keep secrets out of the repo: commit a `.env.example` with the names only, never your real `.env`.

| Variable | What it's for | Example |
| -------- | ------------- | ------- |
| _`VITE_API_URL`_ | _URL of the backend API_ | _`http://localhost:5000`_ |

## Features

- Sign up, log in and manage your profile
- Browse restaurants around Legon, with search and filters (open now, cuisine, area)
- View a restaurant's menu by category, with sold-out items marked unavailable
- Cart: add items, change quantities, see subtotal, delivery fee and total
- Checkout with hall and room number and phone number
- Track an order: confirmed → preparing → out for delivery → delivered
- Rate and review an order after delivery
- Restaurant menu availability manager

## Project structure

```
src/
├── components/ui/      shared Button, Chip, Input, Card
├── components/layout/  app layout and bottom tab bar
├── features/           one folder per feature, each owned by one team member
│   ├── discovery/      Joseph
│   ├── auth/           Roland
│   ├── menu/           Marcia
│   ├── cart/           Wendy
│   └── delivery/       Anobea
├── lib/api.ts          every backend call goes through this
├── styles/             Choply colours and fonts (Tailwind theme)
└── types/              shared data types
```

## Screenshots

Restaurant menu with category and availability filters:

![Restaurant menu](docs/screenshots/restaurant-menu.jpeg)

Admin menu availability screen:

![Menu availability manager](docs/screenshots/manager-menu.jpeg)

## Deployment

_Where it's hosted and how to deploy it (e.g. Vercel, Netlify), including the environment variables set there._

---

## How we work (read this before your first commit)


**Your commits are how your contribution is measured.**

- Commit your own work, from your own GitHub account, often and with clear messages.
- Spread your work over several days; a pile of commits on the last night doesn't help you.
- Commits that only change this README, merge commits and empty commits are **not counted**.

**Use branches and pull requests. Don't push straight to `main`.**

1. Create a branch named `feat/<feature>-<your-name>`, e.g. `feat/login-page-ama`.
2. Commit your work on it and push.
3. Open a pull request into `main` that says what you did.
4. A **team-mate** reviews it and merges it. Don't merge your own pull requests.

**Never commit secrets.** `.env` files, API keys and database passwords stay out of the repo. Make sure `.env` is in your `.gitignore` before your first commit.
