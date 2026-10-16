# Becoming You

Gentle postpartum recovery, one breath at a time.

Becoming You is a web platform for postpartum recovery: guided exercises with video demonstrations, an educational guide for the first months after birth, and resources for experts, guides, and members.

![Becoming You homepage](docs/screenshots/home.png)

## Features

- **Homepage** with a hero video and an expandable postpartum guide covering four key topics.
- **Exercises** with embedded YouTube demonstrations and source links.
- **Guides and experts** directories, a **weight and BMI tracker** at `/tracker`, plus a **Beyond Recovery** program page.
- **Membership** pages: join, pricing, checkout, and account management.
- **Accounts** with login and registration backed by Supabase.
- **Static pages**: FAQ, contact, corporate wellness, diversity, terms, and privacy.

## Tech stack

**Frontend**
- [React 18](https://react.dev) with [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev) with the SWC React plugin
- [React Router](https://reactrouter.com) for routing
- [TanStack Query](https://tanstack.com/query) for data fetching

**UI**
- [Tailwind CSS](https://tailwindcss.com) with `tailwindcss-animate` and `@tailwindcss/typography`
- [shadcn/ui](https://ui.shadcn.com) components built on [Radix UI](https://www.radix-ui.com)
- [Lucide](https://lucide.dev) icons
- [Sonner](https://sonner.emilkowal.ski) toasts and `next-themes`

**Forms and validation**
- [React Hook Form](https://react-hook-form.com) with [Zod](https://zod.dev)

**Backend and data**
- [Supabase](https://supabase.com) for authentication and data (`supabase/` config and edge functions)
- [Drizzle ORM](https://orm.drizzle.team) and `drizzle-kit` for the schema and migrations (`drizzle/`)

**Quality**
- [Vitest](https://vitest.dev) and Testing Library for unit tests
- [Playwright](https://playwright.dev) for end-to-end tests
- [ESLint](https://eslint.org) with TypeScript and React Hooks rules

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 18 or newer (npm is included)
- [Git](https://git-scm.com)

### 1. Clone the repository

```bash
git clone https://github.com/zhannach/becoming-you-web.git
cd becoming-you-web
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

The app reads its Supabase settings from `.env` at the project root. Make sure the file contains these keys:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
VITE_SUPABASE_PROJECT_ID=your_supabase_project_id
```

Get the values from your Supabase project's API settings.

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:8080 in your browser. The page reloads automatically when you change files.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port 8080 |
| `npm run build` | Create a production build in `dist/` |
| `npm run build:dev` | Create a development-mode build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit tests once with Vitest |
| `npm run test:watch` | Run Vitest in watch mode |

## Project structure

```
src/
├── pages/        # One component per route
├── components/   # Shared components (header, footer, guide, video) and shadcn/ui
├── contexts/     # Shared app state, such as checkout
├── data/         # Exercise and content data
├── hooks/        # Custom React hooks
├── integrations/ # Supabase client setup
└── lib/          # Utilities
drizzle/          # Database schema and migrations
supabase/         # Supabase config and edge functions
docs/             # Agent and project documentation
```

## Contributing

1. Create a branch from `main`.
2. Make your changes and run `npm run lint` and `npm test`.
3. Open a pull request against `main`.
