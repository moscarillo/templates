<div align="center">

# 🧭 rr8-template

**A batteries-included, full-stack starter: React Router 8 + Tailwind 4 + Prisma 7 + TypeScript.**
_Skip the yak-shaving. Start shipping._

![React Router](https://img.shields.io/badge/React_Router-8.5-CA4245?logo=reactrouter&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7.10-2D3748?logo=prisma&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5.1-6E9F18?logo=vitest&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A522.22-339933?logo=nodedotjs&logoColor=white)

[Quick start](#-quick-start-the-90-second-version) ·
[Recipes](#-recipes) ·
[Scripts](#-scripts-cheat-sheet) ·
[Gotchas](#-here-be-dragons-gotchas) ·
[🤖 For AI agents](#-for-ai-agents)

</div>

---

## ✨ What's in the box

| Layer            | Tool                                         | What it does for you                                   |
| ---------------- | -------------------------------------------- | ------------------------------------------------------ |
| 🧭 Routing & SSR | **React Router 8** (framework mode)          | Server rendering, loaders/actions, typed route modules |
| ⚛️ UI            | **React 19**                                 | You know this one                                      |
| 🎨 Styling       | **Tailwind CSS 4** (via `@tailwindcss/vite`) | Utility classes, zero config to get going              |
| 🗄️ Database      | **Prisma 7** + **PostgreSQL 15** (Docker)    | Type-safe queries and migrations                       |
| 📝 Types         | **TypeScript 6** (strict)                    | Auto-generated route types via `react-router typegen`  |
| ⚡ Build         | **Vite 8**                                   | Fast dev server, fast builds                           |
| 🧪 Unit tests    | **Vitest 5** + Testing Library + jsdom       | `globals: true`, jest-dom matchers ready               |
| 🎭 E2E tests     | **Playwright**                               | Chromium, Firefox and WebKit                           |
| 📏 Quality       | **ESLint 10** (flat config) + **Prettier**   | Lint, a11y, import order, formatting                   |
| 🐳 Local infra   | **Docker Compose**                           | Postgres + Adminer (a database GUI in your browser)    |

---

## 🚀 Quick start (the 90-second version)

```bash
npm install                 # 📦 grab the goods
cp .env.example .env        # 🔑 DATABASE_URL already matches Docker
npm run db:up               # 🐳 start Postgres (and Adminer)
npm run db:migrate          # 🗄️ create tables from prisma/schema.prisma
npm run dev                 # 🏁 http://localhost:5173
```

Seeing **"Welcome to Your App"**? 🎉 You're in business.

> [!TIP]
> Already have the zipped template (it ships with `node_modules`)? Run `npm install` anyway. It costs a few seconds and fixes any native binaries built for a different machine.

### Prerequisites

- **Node.js ≥ 22.22** (React Router 8's minimum; Node 24 or 26 work great)
- **npm ≥ 10**
- **Docker** with Compose, for the local database
- _Optional:_ VS Code with the Prettier and ESLint extensions (format-on-save is preconfigured in `.vscode/settings.json`)

---

## 🆕 Starting a new project from this template

A quick checklist so your shiny new app doesn't introduce itself as "rr8-template":

- [ ] Rename `"name"` and `"description"` in `package.json`
- [ ] Change the database name, user and password in `docker-compose.yml` **and** `DATABASE_URL` in `.env.example` (they must match)
- [ ] Rename `container_name` values in `docker-compose.yml` so two projects don't collide
- [ ] Swap `public/favicon.ico` for your own icon (the compass is lovely, but it's not _yours_ 🧭)
- [ ] Replace the example `User` / `Post` models in `prisma/schema.prisma`
- [ ] Pick a new `peacock.color` in `.vscode/settings.json` so you can tell your editor windows apart 🦚
- [ ] Update `<title>` and meta in `app/routes/home.tsx`
- [ ] `git init` and make that first glorious commit

---

## 📜 Scripts cheat sheet

| Command                                  | What happens                                                                                       |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `npm run dev`                            | Dev server with HMR on **:5173**                                                                   |
| `npm run build`                          | `prisma migrate deploy` → `prisma generate` → `react-router build` (⚠️ needs a reachable database) |
| `npm start`                              | Serves `build/` in production mode (default **:3000**, override with `PORT`)                       |
| `npm run typecheck`                      | Generates route types, then `tsc`                                                                  |
| `npm run lint` / `lint:fix`              | ESLint over all TS/JS files                                                                        |
| `npm run format` / `format:check`        | Prettier write / check                                                                             |
| `npm test`                               | Vitest in watch mode                                                                               |
| `npx vitest run`                         | Vitest once (CI-style)                                                                             |
| `npm run test:ui`                        | Vitest browser UI                                                                                  |
| `npm run test:coverage`                  | Coverage report (v8)                                                                               |
| `npm run test:e2e`                       | Playwright (starts the dev server itself)                                                          |
| `npm run test:e2e:ui` / `test:e2e:debug` | Playwright UI mode / step-through debugger                                                         |
| `npm run db:up` / `db:down`              | Start / stop the Docker services                                                                   |
| `npm run db:setup`                       | `db:up`, wait 5s, then `db:migrate` (first-run shortcut)                                           |
| `npm run db:migrate`                     | Create and apply a migration (`prisma migrate dev`)                                                |
| `npm run db:generate`                    | Regenerate the Prisma client                                                                       |
| `npm run db:reset`                       | 💣 Drop everything and re-run all migrations                                                       |
| `npm run db:studio`                      | Prisma Studio, a GUI for your data                                                                 |

---

## 🗺️ Project tour

```text
rr8-template/
├── app/                      # 🏠 everything that ships to users
│   ├── root.tsx              #    HTML shell, <Links/>, <Scripts/>, global ErrorBoundary
│   ├── routes.ts             #    📍 THE route table: every route must be registered here
│   ├── routes/
│   │   ├── home.tsx          #    "/" route module (meta + component)
│   │   └── __tests__/        #    unit tests live next to what they test
│   ├── components/           #    shared React components (empty: yours to fill)
│   ├── lib/                  #    helpers, db client, etc. (empty: yours to fill)
│   └── app.css               #    Tailwind entry: `@import "tailwindcss";`
├── prisma/
│   └── schema.prisma         # 🗄️ models (migrations land in prisma/migrations/)
├── tests/
│   ├── setup/test-setup.ts   # 🧪 jest-dom matchers, cleanup, test DATABASE_URL
│   └── e2e/                  # 🎭 Playwright specs go here
├── public/                   # 🖼️ static files served from "/"
│   └── favicon.ico           #    the little compass in your browser tab
├── .react-router/            # 🤖 generated route types (never edit; gitignored)
├── build/                    # 📦 production output (gitignored)
├── docker-compose.yml        # 🐳 Postgres :5432 + Adminer :8080
├── prisma.config.ts          # Prisma 7 config (loads .env, sets schema & migrations path)
├── react-router.config.ts    # SSR on/off (on by default)
├── vite.config.ts            # Tailwind + React Router plugins, tsconfig paths
├── vitest.config.ts          # jsdom, globals, setup files, coverage
├── playwright.config.ts      # 3 browsers, serial, auto-starts dev server
├── eslint.config.cjs         # flat config: TS, React, hooks, a11y, import order
└── tsconfig.json             # strict, `~/*` → `app/*`
```

---

## 🍳 Recipes

### 1. Add a page

**a)** Create `app/routes/about.tsx`:

```tsx
import type { Route } from "./+types/about";

export const meta: Route.MetaFunction = () => [{ title: "About" }];

export default function About() {
  return <h1 className="text-3xl font-bold">About us 👋</h1>;
}
```

**b)** Register it in `app/routes.ts` (React Router 8 uses a route _config_, not file-system magic):

```ts
import { index, route } from "@react-router/dev/routes";

import type { RouteConfig } from "@react-router/dev/routes";

export default [index("routes/home.tsx"), route("about", "routes/about.tsx")] satisfies RouteConfig;
```

The `./+types/about` import comes to life once the dev server or `npm run typecheck` runs typegen.

<details>
<summary><b>More route shapes: params, layouts, prefixes</b></summary>

```ts
import { index, layout, prefix, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("posts/:postId", "routes/post.tsx"), // dynamic param
  layout("routes/dashboard-layout.tsx", [
    // shared layout with <Outlet/>
    route("dashboard", "routes/dashboard.tsx"),
    route("settings", "routes/settings.tsx"),
  ]),
  ...prefix("admin", [route("users", "routes/admin-users.tsx")]), // /admin/users
  route("*", "routes/not-found.tsx"), // catch-all
] satisfies RouteConfig;
```

</details>

### 2. Load data (loader) and handle forms (action)

```tsx
import { Form } from "react-router";

import type { Route } from "./+types/post";

export async function loader({ params }: Route.LoaderArgs) {
  return { postId: params.postId, title: "Hello" }; // runs on the server
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const title = String(form.get("title") ?? "");
  // ...save it...
  return { ok: true, title };
}

export default function Post({ loaderData, actionData }: Route.ComponentProps) {
  return (
    <Form method="post" className="space-y-2">
      <h1>{loaderData.title}</h1>
      <input name="title" className="border p-2 rounded" />
      <button className="bg-black text-white px-4 py-2 rounded">Save</button>
      {actionData?.ok && <p>Saved “{actionData.title}” ✅</p>}
    </Form>
  );
}
```

Types for `params`, `loaderData` and `actionData` are inferred for you. No hand-written interfaces needed.

### 3. Talk to the database

> [!IMPORTANT]
> Prisma 7 requires a **driver adapter** to connect. It isn't installed yet, so add it once:
>
> ```bash
> npm install @prisma/adapter-pg
> ```

Create `app/lib/db.server.ts`. The `.server` suffix guarantees it never ends up in the browser bundle:

```ts
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

declare global {
  var __prisma: PrismaClient | undefined;
}

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });

// Reuse one client across hot reloads in dev, or you'll run out of connections fast.
export const prisma = globalThis.__prisma ?? new PrismaClient({ adapter });
if (process.env.NODE_ENV !== "production") globalThis.__prisma = prisma;
```

Then use it in any loader or action:

```ts
import { prisma } from "~/lib/db.server";

export async function loader() {
  return { posts: await prisma.post.findMany({ where: { published: true } }) };
}
```

### 4. Change the schema

```bash
# edit prisma/schema.prisma, then:
npm run db:migrate -- --name add_comments   # creates + applies a migration, regenerates the client
```

Commit the generated `prisma/migrations/` folder. That's how production learns about your changes (`npm run build` runs `prisma migrate deploy`).

### 5. Write a unit test

Put `*.test.tsx` (or `*.spec.ts`) anywhere outside `tests/e2e/`:

```tsx
import { render, screen } from "@testing-library/react";

import Home from "../home";

it("says hello", () => {
  render(<Home />);
  expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
});
```

`describe`, `it`, `expect` and `vi` are global, and jest-dom matchers (`toBeInTheDocument`, `toHaveClass`...) are preloaded. For mocking Prisma, `vitest-mock-extended` is installed: `mockDeep<PrismaClient>()`.

### 6. Write an end-to-end test

```bash
npx playwright install              # one-time: download browsers
```

`tests/e2e/home.spec.ts`:

```ts
import { expect, test } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Welcome");
});
```

Run `npm run test:e2e`. Playwright boots the dev server for you (with `TEST_MODE=true`). In a hurry? `npx playwright test --project=chromium`.

### 7. Style things

Use Tailwind classes directly in JSX. For custom design tokens, Tailwind 4 is **CSS-first**: add them to `app/app.css`:

```css
@import "tailwindcss";

@theme {
  --color-brand: #344b3d;
  --font-sans: "Montserrat", ui-sans-serif, system-ui, sans-serif;
}
```

Now `bg-brand` and `font-sans` just work. (See the dragons below about `tailwind.config.ts`.)

### 8. Environment variables

- Server code reads `process.env.X`, which is populated from `.env` in dev.
- Browser code can only see variables prefixed `VITE_`, via `import.meta.env.VITE_X`. **Never put secrets in `VITE_` vars.**
- In production, set real environment variables on your host; `npm start` doesn't read `.env`.

---

## 🐳 Database & Docker

| Service          | URL / port              | Credentials                                                            |
| ---------------- | ----------------------- | ---------------------------------------------------------------------- |
| PostgreSQL 15    | `localhost:5432`        | user `app_user` · pass `app_password` · db `your_app_db`               |
| Adminer (DB GUI) | <http://localhost:8080> | System **PostgreSQL**, server **postgres**, then the credentials above |

Data survives restarts in the `postgres_data` Docker volume. To truly start over: `docker compose down -v` 🧹

---

## 🚢 Deploying

The build is a plain Node server, so it deploys anywhere Node runs (Fly, Render, Railway, a VPS, a container...).

```bash
DATABASE_URL=postgres://... npm run build   # migrates, generates client, builds
DATABASE_URL=postgres://... npm start       # serves on $PORT (default 3000)
```

Ship `build/`, `package.json`, `package-lock.json`, `prisma/` and `prisma.config.ts`, and install production deps (`npm ci --omit=dev`). Note that the `prisma` CLI is a regular dependency precisely so `migrate deploy` works in production.

---

## 🐉 Here be dragons (gotchas)

| Symptom                                                  | Why                                                                                             | Fix                                                                                             |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Postgres container exits on first start                  | `init.sql` is currently an **empty directory**, not a file, and Postgres tries to run it as SQL | Replace it with a real file: `rmdir init.sql && touch init.sql` (put any seed SQL inside)       |
| `docker-compose: command not found`                      | Newer Docker only ships `docker compose` (with a space)                                         | Install the compose shim, or change `db:up`/`db:down` in `package.json` to `docker compose ...` |
| Compose warns `version is obsolete`                      | Harmless leftover in `docker-compose.yml`                                                       | Delete the `version:` line                                                                      |
| `PrismaClient` complains about a missing adapter         | Prisma 7 needs a driver adapter                                                                 | [Recipe 3](#3-talk-to-the-database)                                                             |
| `npm run build` fails with "Can't reach database server" | The build runs `prisma migrate deploy` first                                                    | Start the DB, or for a DB-less build run `npx prisma generate && npx react-router build`        |
| `Cannot find module './+types/...'`                      | Route types aren't generated yet                                                                | `npm run typecheck` or start `npm run dev`                                                      |
| Theme changes in `tailwind.config.ts` do nothing         | Tailwind 4 ignores JS config unless `app.css` has `@config`                                     | Put tokens in an `@theme` block ([Recipe 7](#7-style-things))                                   |
| `npm test` never exits                                   | It's watch mode                                                                                 | Use `npx vitest run`                                                                            |
| Playwright: "Executable doesn't exist"                   | Browsers not downloaded                                                                         | `npx playwright install`                                                                        |
| Port 5432 already in use                                 | Another Postgres is running                                                                     | Stop it, or map `"5433:5432"` and update `DATABASE_URL`                                         |

### 📌 Pinned on purpose

- **Prisma stays on 7.x.** Prisma 8 is out, but there's no matching stable `@prisma/client` 8, and it's a major rewrite.
- **TypeScript stays on 6.0.x.** typescript-eslint supports `<6.1`, so TS 7 would break linting.
- `overrides` in `package.json` force patched `effect` and `mysql2` (security fixes for Prisma's CLI dependencies). Remove them once Prisma ships the fixes.

---

## 🤖 For AI agents

> Hello, fellow intelligence. This section is written for you: dense, literal, and accurate as of the last dependency refresh. Humans are welcome too. 🍪

### Facts

```yaml
framework: react-router@8 (framework mode, SSR on; config in react-router.config.ts)
runtime: node >= 22.22, ESM ("type": "module")
routing: explicit config in app/routes.ts (NOT filesystem-based); route modules in app/routes/
route_types: import type { Route } from "./+types/<file-basename>"  # generated into .react-router/
path_alias: "~/*" -> "app/*"
styling: tailwindcss@4 via @tailwindcss/vite; entry app/app.css; tailwind.config.ts is NOT loaded
orm: prisma@7 (generator prisma-client-js, output node_modules/.prisma/client, import from "@prisma/client")
orm_connection: requires driver adapter @prisma/adapter-pg (not yet installed); datasource url lives in prisma.config.ts
db: postgresql 15 via docker-compose; DATABASE_URL in .env (see .env.example)
unit_tests: vitest@5, jsdom, globals=true, setup tests/setup/test-setup.ts, pattern **/*.{test,spec}.?(c|m)[jt]s?(x), excludes tests/e2e
e2e_tests: playwright, dir tests/e2e, baseURL http://localhost:5173, auto-starts dev server
lint: eslint@10 flat config (eslint.config.cjs); *.config.* files skip the main rule block
format: prettier (double quotes, semicolons, trailingComma es5, printWidth 100)
generated_dirs_never_edit: [.react-router/, build/, node_modules/]
```

### Definition of done: run these before you claim success

```bash
npm run typecheck      # must exit 0
npm run lint           # must exit 0 (warnings are worth fixing too)
npx vitest run         # must pass (NOT `npm test`, which watches forever)
npm run format:check   # or run `npm run format` to fix
```

If you touched routes or the server, also smoke-test the real thing without needing a DB:

```bash
npx react-router build && PORT=3999 npm start   # then: curl -s localhost:3999
```

### Conventions to follow

1. **New route = two edits**: create `app/routes/<name>.tsx` **and** register it in `app/routes.ts`. A file alone does nothing.
2. Type route modules with the generated `Route` namespace (`Route.LoaderArgs`, `Route.ActionArgs`, `Route.ComponentProps`, `Route.MetaFunction`). Don't hand-roll prop types for loader data.
3. Server-only code (DB, secrets, Node APIs) goes in files ending `.server.ts`, and is imported only from loaders and actions.
4. Import order is enforced: builtin → external → internal → parent → sibling → index → object → **type**, with blank lines between groups and alphabetized. `import type` statements go last.
5. Unused vars must start with `_` to silence the linter.
6. Schema change → `npm run db:migrate -- --name <snake_case>` → commit `prisma/migrations/`. Don't hand-edit applied migrations.
7. Tests go beside the code in `__tests__/` folders or as `*.test.tsx` siblings; E2E specs go in `tests/e2e/*.spec.ts`.
8. Prefer Tailwind utilities over new CSS; put design tokens in `@theme` inside `app/app.css`.

### Guardrails

- 🚫 Don't upgrade `prisma`/`@prisma/client` past 7.x or `typescript` past 6.0.x without being asked (see [Pinned on purpose](#-pinned-on-purpose)).
- 🚫 Don't run `npm run db:reset` or `docker compose down -v` without permission: they delete data.
- 🚫 Don't commit `.env`; only `.env.example`, with placeholder values.
- 🚫 Don't edit anything in `.react-router/`; it's regenerated.
- ⚠️ `npm run build` needs a live database (it runs `prisma migrate deploy`). In sandboxes without Docker, use the DB-less build above.
- ⚠️ `npm test` and `npm run dev` are long-running. Run them in the background or use the one-shot alternatives.

---

## 📚 Learn more

- [React Router docs](https://reactrouter.com) – routing, loaders, actions, SSR
- [Tailwind CSS docs](https://tailwindcss.com/docs) – utilities and `@theme`
- [Prisma docs](https://www.prisma.io/docs) – schema, migrations, [driver adapters](https://pris.ly/d/driver-adapters)
- [Vitest](https://vitest.dev) · [Testing Library](https://testing-library.com) · [Playwright](https://playwright.dev)

## 📄 License

MIT. Go build something delightful. 🚀
