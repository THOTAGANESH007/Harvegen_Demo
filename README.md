# Harvegen

**Learn embedded systems by building real hardware.**

Harvegen is a full-stack learning platform for embedded engineers. It combines structured tutorials, production-style projects, long-form articles and an **in-browser STM32 simulator**, all managed through a built-in admin CMS.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-18-149eca?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47a248?logo=mongodb)

---

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [Design system](#design-system)
- [Admin CMS](#admin-cms)
- [STM32 simulator](#stm32-simulator)
- [API overview](#api-overview)
- [Scripts](#scripts)
- [Troubleshooting](#troubleshooting)

---

## Features

**Learning content**
- **Tutorials:** courses are split into modules and lessons and read in a docs-style two-pane reader with an "On this page" navigation rail.
- **Projects:** each comes with difficulty, target MCU, tags, a GitHub link and Markdown write-ups.
- **Articles:** long-form deep dives with callouts (note, tip, warning) and syntax-highlighted code.
- **Code playground:** compiles and runs C, C++ and Python snippets in the page, using Judge0.
- **Microcontroller guide:** specs, highlights and curated content for STM32, LPC1768 and Arduino.
- **Resources:** source code, datasheets and toolchains.

**Accounts**
- Email and password sign-up confirmed with an emailed one-time code (OTP).
- JWT session stored in an httpOnly cookie.
- Profile dashboard with learning progress.

**Admin CMS** (`/admin`, admins only)
- Create, edit and delete projects, courses, tutorial modules, articles, resources, hero slides and users.
- Drag-to-reorder courses and modules.
- Image uploads to Cloudinary.
- Contact leads inbox with CSV export.

**STM32 simulator** (`/simulator`)
- A virtual STM32F103C8 "Blue Pill" board with a Monaco code editor, a drag-and-drop circuit canvas and a serial monitor.
- Generates starter code from your wiring.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router), React 18 |
| Styling | Tailwind CSS 3, `@tailwindcss/typography`, Inter + JetBrains Mono via `next/font` |
| UI pieces | Radix UI primitives, `react-icons`, Embla Carousel, Monaco Editor |
| Content | `react-markdown`, `remark-gfm`, `remark-directive`, `rehype-highlight`, `rehype-slug` |
| Data | MongoDB with Mongoose 9, validated with Zod |
| Auth | `jose` (JWT), `bcryptjs`, OTP over email |
| Services | Nodemailer (SMTP), Cloudinary (media), Judge0 via RapidAPI (code execution) |

---

## Getting started

### Prerequisites

- **Node.js 20+** and npm
- A **MongoDB** database. MongoDB Atlas works, or run one locally.
- Optional, each enabling one feature:
  - SMTP credentials: email OTPs and contact notifications
  - a Cloudinary account: admin image uploads
  - a RapidAPI Judge0 key: the code playground

### 1. Install

```bash
git clone <repo-url> harvegen
cd harvegen
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

Fill in the values. See [Environment variables](#environment-variables).

### 3. Run the dev server

```bash
npm run dev
```

Open <http://localhost:3000>.

> On some machines Turbopack (the default dev bundler in Next 16) hangs while compiling the middleware. If the server never responds, start it with webpack instead:
> ```bash
> npx next dev --webpack
> ```

### 4. Create an admin account

1. Sign up through the site (**Sign in → Sign up**) and confirm the emailed code.
2. In MongoDB, set that user's `role` to `"admin"` in the `users` collection.
3. Sign in again. You'll be redirected to `/admin`.

Admins can promote other users from **Admin → Users**.

### 5. Seed sample content (optional)

While signed in as an admin, call the seed endpoint. It fills the database with sample projects, tutorials, resources and hero slides:

```bash
curl -X POST http://localhost:3000/api/admin/seed -H "Cookie: auth_token=<your auth_token cookie>"
```

---

## Environment variables

Keep these in `.env.local`, which git ignores. Never commit real credentials.

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes (production) | Signs session cookies. In development the app falls back to a built-in insecure default, so always set it in production. |
| `NEXT_PUBLIC_APP_URL` | Recommended | Public base URL, used for metadata and links |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | For email | Sends OTP codes and notifications. With Gmail, use an [App Password](https://myaccount.google.com/apppasswords), not your account password. |
| `ADMIN_EMAIL` | For email | Receives contact-form notifications |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | For uploads | Image uploads from the admin panel |
| `RAPIDAPI_KEY`, `RAPIDAPI_HOST` | For playground | Judge0 code execution (`judge0-ce.p.rapidapi.com`) |

---

## Project structure

```
app/                      Next.js App Router
├─ page.js                Home
├─ tutorials/ projects/ articles/ microcontrollers/ resources/ about/ profile/ auth/
├─ simulator/             STM32 simulator (full-screen layout)
├─ admin/                 Admin CMS (protected by middleware.js)
└─ api/                   REST route handlers (see API overview)
components/
├─ ui/                    Design-system primitives (Button, Badge, Card, PageHeader, …)
├─ admin/                 Admin sidebar, data table and content forms
├─ simulator/             Simulator engine, editor, circuit canvas, serial monitor
└─ *.jsx                  Page-level components (Home, Navbar, Footer, Projects, …)
context/UserContext.js    Client-side session state
lib/                      DB connection, email, Cloudinary, validation, API helpers
models/                   Mongoose schemas (User, Project, Tutorial, Article, Course, …)
middleware.js             Guards /admin/* using the JWT role claim
styles/globals.css        Tailwind layers, design tokens, utilities
tailwind.config.js        Theme: colours, fonts, shadows, animations
```

---

## Design system

The UI follows a restrained, product-style design language: neutral surfaces, one accent colour and consistent spacing.

- **Colours:**
  - `ink-50 … ink-950` is the neutral scale for text, borders and surfaces.
  - `primary-*` is the brand blue, with `primary-600` used for primary actions.
- **Type:** Inter for UI text, JetBrains Mono for code, part numbers and specs.
- **Primitives** in `components/ui/`:
  - `Button`: renders a Next `<Link>` when given `href`. Variants: `default`, `secondary`, `ghost`, `dark`, `inverse`, and more.
  - `Badge` and `difficultyVariant()`
  - `Card`
  - Layout helpers in `page.jsx`: `Container`, `PageHeader`, `SectionHeading`, `CTASection`, `EmptyState`, `FilterTabs`, `Pagination`, `Stat`, `Breadcrumbs`
- **CSS recipes** in `globals.css`: `.surface`, `.surface-interactive`, `.input`, `.label`, `.chip`, `.eyebrow`, and the backgrounds `.bg-grid`, `.bg-grid-dark`, `.bg-dots`.

Build new pages from these primitives rather than hand-rolling styles, so the product stays consistent.

---

## Admin CMS

`/admin` uses the same light design system as the public site, and only admins can open it. `middleware.js` verifies the `auth_token` cookie and its `role` claim, and the write APIs check the role again on the server.

| Section | What it manages |
| --- | --- |
| Dashboard | Content counts and quick actions |
| Projects / Articles / Resources | Content with Markdown bodies and Cloudinary images |
| Courses / Tutorials (Modules) | Course catalogue and ordered modules (drag to reorder) |
| Hero Slider | Slides shown on the home page carousel |
| Users | Accounts and roles |
| Leads / CRM | Contact-form submissions, status tracking, CSV export |

---

## STM32 simulator

`/simulator` is a self-contained IDE for an STM32F103C8 "Blue Pill" board:

- **Editor:** a Monaco editor with a project file tree (`main.c`, `diagram.json`, `CMakeLists.txt`).
- **Build:** checks C syntax in several passes and checks STM32 HAL function calls, reporting errors by line.
- **Run:** the engine does not compile C. It reads `HAL_GPIO_WritePin`, `HAL_Delay` and `printf` calls and replays them against simulated GPIO ports A–C. Output appears in the serial monitor.
- **Circuit canvas:** place LEDs, resistors, buttons, buzzers, potentiometers, a DHT22 and an LCD, then wire them to board pins. Paths are traced through passive parts.
- **Generate Code:** produces `main.c` and `diagram.json` from the wiring.

The core logic is in `components/simulator/stm32Engine.js`.

---

## API overview

All handlers live under `app/api/`. Write operations need an admin session unless noted otherwise.

| Route | Methods | Notes |
| --- | --- | --- |
| `/api/auth/login`, `/api/auth/logout`, `/api/auth/register` | POST | Session management |
| `/api/send-otp`, `/api/verify-otp` | POST | Email OTP sign-up and sign-in |
| `/api/projects[/slug]` | GET, POST, PUT, DELETE | Supports `featured`, `difficulty`, `q`, `page` and `limit` |
| `/api/tutorials[/slug]` | GET, POST, PATCH, PUT, DELETE | Filter by `course`, plus `sort` and pagination; PATCH reorders modules |
| `/api/articles[/slug]`, `/api/resources[/id]`, `/api/hero-slider[/id]` | GET, POST, PUT, DELETE | Content CRUD |
| `/api/courses[/id]` | GET, POST, PATCH, PUT, DELETE | Course CRUD; PATCH reorders courses |
| `/api/users[/id]` | GET, PUT, DELETE | User management |
| `/api/contact[/id]` | POST (public), GET, PATCH, DELETE | Contact form and leads (PATCH updates status) |
| `/api/upload` | POST | Cloudinary upload |
| `/api/execute` | POST | Judge0 code execution, rate-limited to 5 requests per 10 seconds per IP |
| `/api/admin/seed` | POST | Seed sample data |

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build (add `-- --webpack` if Turbopack misbehaves) |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

---

## Troubleshooting

- **Dev server stuck on "Compiling middleware…":** run `npx next dev --webpack`.
- **No OTP email arrives:** check the `SMTP_*` values. Gmail needs an App Password.
- **Image uploads fail in the admin panel:** check the `CLOUDINARY_*` values.
- **Code playground says `RAPIDAPI_KEY is missing`:** add your Judge0 RapidAPI key.
- **Redirected away from `/admin`:** your user's `role` must be `"admin"`. Sign out and back in after changing it.
