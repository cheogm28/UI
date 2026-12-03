# 🦸 Superhero Universe — Heroes Collection SPA

A single page app to browse a collection of heroes and villains: search, filter, paginate, mark favorites, and **share a URL that opens the app in exactly the same state I'm looking at** 🔗.

This project is part of the React course by **DevTalles** 🎓. A quick note on who did what, so it's clear:

- 🎨 **Me:** the UI mockup (styling, layout and UX), all the React logic (components, hooks, context, routing, data fetching, state-in-URL) and the TypeScript typing.
- 🧑‍🏫 **The instructor:** the backend API, provided as part of the course.
- 🤖 **AI:** helped me with the first mockup of the app's look; everything functional was written by me.

## 🎬 Demo

[Demo]

https://cheogm28.github.io/UI/06-single_page_app/#/

Note: the app Be uses a free tier service so you probably need to wait like 1 minute till the BE wakes up. 


---

## ✨ Features

- 📋 **Hero listing** with a stats dashboard (total, heroes, villains, favorites).
- 🗂️ **Tabs** to switch between All / Favorites / Heroes / Villains.
- 🔎 **Search** by name, plus **advanced filters**.
- ⭐ **Favorites** managed with React Context.
- 📄 **Pagination** driven by the URL.
- 🔗 **Shareable state**: tab, page, search and filters live in the URL query params, so anyone opening the link sees the same view.
- 🧭 **Hero detail page** by slug (`/heroes/:idSlug`) with breadcrumbs.
- ⚡ **Lazy-loaded routes** and cached server state.

## 🧰 Tech stack

| Area | Technology |
| --- | --- |
| UI | [React 19](https://react.dev/) + React Compiler |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Build tool | [Vite](https://vite.dev/) |
| Routing | [React Router](https://reactrouter.com/) |
| Server state / caching | [TanStack Query](https://tanstack.com/query) (+ Devtools) |
| HTTP client | [Axios](https://axios-http.com/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/), `tw-animate-css` |
| Components | [shadcn/ui](https://ui.shadcn.com/), [Base UI](https://base-ui.com/), `class-variance-authority` |
| Icons / fonts | [Lucide](https://lucide.dev/), Inter variable font |
| Linting | [oxlint](https://oxc.rs/docs/guide/usage/linter) |
| Package manager | Yarn 4 on Node |

## 🧠 What I practiced

- Organizing a **feature-based folder structure** (`actions`, `api`, `components`, `context`, `hooks`, `interfaces`, `pages`, `layouts`).
- Separating the **Axios instance** from **actions**, and consuming them with **TanStack Query**.
- **Custom hooks** and **Context API** for shared state (favorites).
- Using the **URL as the source of truth** with `useSearchParams` for filters and pagination.
- **Code splitting** with `React.lazy`, nested routes and layouts.
- Typing API responses with **TypeScript** interfaces.
- Building reusable UI with **shadcn/ui + Tailwind** and caring about UX details.

## 🗂️ Project structure

```
src/
├── components/
│   ├── ui/         # shadcn/ui primitives
│   └── custom/     # Header, Pagination, StatsCard, Breadcrumbs...
├── heroes/
│   ├── actions/    # Data-fetching functions
│   ├── api/        # Axios instance
│   ├── context/    # Favorites context
│   ├── hooks/      # Custom hooks
│   ├── interfaces/ # TypeScript types
│   ├── layouts/
│   └── pages/      # home, search, hero
├── router/         # Route definitions
└── lib/
```

## 🚀 Getting started

You need Node and Yarn installed, plus the backend provided by the course running.

```bash
yarn install
```

Create a `.env` file pointing to the API:

```bash
VITE_API_URL=http://localhost:3000
```

Then:

```bash
yarn dev       # start the dev server
yarn build     # type-check + production build
yarn preview   # preview the production build
yarn lint      # run oxlint
```

## 🙌 Credits

- Course and backend: **DevTalles** 🎓
- UI mockup, UX and front-end logic: me 💻

Feel free to reach out if you want to chat about the project!
