# Portfolio with Contentful

A single-page developer portfolio built with Next.js (App Router). All copy —
hero, about, projects, toolkit and contact — is published through Contentful,
and an optional Grok-powered chat assistant answers visitor questions using
only that same published content.

## Stack

- [Next.js](https://nextjs.org) (App Router, Turbopack)
- [Contentful](https://www.contentful.com) as the content source (Content
  Delivery API)
- [Groq](https://groq.com) for the optional portfolio chat
  assistant
- [Tailwind CSS](https://tailwindcss.com) and [Motion](https://motion.dev) for
  styling and animation
- [Vitest](https://vitest.dev) and [Testing Library](https://testing-library.com)
  for tests

## Getting started

Requires Node 22+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The homepage is composed
in [`app/page.tsx`](app/page.tsx) from the Contentful entries described below.

## Environment variables

Set these in `.env.local` for local development, and as build/runtime
environment variables in your deployment platform (for example, Vercel
project settings). Never commit real values.

| Variable                    | Required | Purpose                                                                 |
| ---------------------------- | -------- | ------------------------------------------------------------------------ |
| `CONTENTFUL_SPACE_ID`        | Yes      | Contentful space to read published entries from.                         |
| `CONTENTFUL_ACCESS_TOKEN`    | Yes      | Content Delivery API token (read-only, published entries only).         |
| `CONTENTFUL_ENVIRONMENT`     | No       | Contentful environment id. Defaults to `master`.                        |
| `GROK_API_KEY`               | No       | Enables the chat assistant. Without it, the assistant reports itself as not configured instead of erroring. |
| `GROK_MODEL`                 | No       | Overrides the default Groq model used for chat replies.             |
| `NEXT_PUBLIC_SITE_URL`       | No       | Absolute deployment URL, used for canonical links, Open Graph metadata, `sitemap.xml` and `robots.txt`. Omit rather than set it to a placeholder (such as `localhost`); unset, these features simply omit the affected fields. |
| `HTTPS_PROXY` / `HTTP_PROXY` | No       | Routes only the Grok request through an outbound proxy, when your hosting network requires one. |

The Contentful credentials are read-only against published content — the app
never writes to Contentful. The Grok key is only ever sent to Groq's API
from the server (see [`lib/chatbot/grok.ts`](lib/chatbot/grok.ts)); it is
never exposed to the browser.

## Scripts

```bash
npm run dev          # start the dev server
npm run build        # production build
npm run start        # run a production build
npm run lint         # eslint
npm run typecheck    # generate route types, then tsc --noEmit
npm test             # run the vitest suite once
npm run test:watch   # run the vitest suite in watch mode
```

## Deployment

This app is deployed on [Vercel](https://vercel.com) with normal Next.js
server routes (**not** a static export) — `app/api/chat/route.ts` needs a
server to run on. Deploying it as a static export is not supported.

### Content refresh behavior

The homepage (`app/[lang]/page.tsx`) uses time-based Incremental Static Regeneration
(`export const revalidate = 300`); the chat assistant's knowledge cache
(`lib/chatbot/knowledge.ts`) uses the same 300-second window. In practice
this means:

- The page is prerendered at build time and served from cache. Once the
  cached copy is older than 5 minutes, the next visitor still receives it and
  triggers a background re-render with fresh Contentful data; visitors after
  that re-render finishes see the updated page. An edit is therefore not
  guaranteed to appear within exactly 5 minutes — on a quiet site it appears
  after the first request that follows the 5-minute window.
- There is currently no on-demand revalidation webhook (a Contentful webhook
  calling `revalidatePath`/`revalidateTag` would be the future improvement),
  so this time-based window, or a redeploy, is the only refresh mechanism.

## SEO

`app/sitemap.ts` and `app/robots.ts` generate `sitemap.xml` and `robots.txt`
at build/request time. Both read `NEXT_PUBLIC_SITE_URL`; when it is not
configured, the sitemap returns no entries and `robots.txt` omits the
`Sitemap:` line, so no placeholder host is ever published.

## Languages (English and Arabic)

The site is available in English (default, left-to-right) and Arabic
(right-to-left):

- **Routing:** every page lives under `app/[lang]`. `proxy.ts` keeps English
  on the existing unprefixed URLs (`/` is rewritten to `/en` internally, and
  `/en/...` redirects to the unprefixed URL); Arabic is served from `/ar`.
  The header's language switcher keeps the current path and in-page anchor.
- **Interface copy:** all interface text lives in `lib/i18n/dictionaries`.
  `en.ts` is the source shape, so a missing Arabic string fails the type
  check. Server components receive a `locale` prop; client components read
  the dictionary through `useI18n()` (`components/i18n/i18n-provider.tsx`).
- **Right-to-left layout:** the layout sets `lang` and `dir` on `<html>`.
  Styles use logical properties (`ms-*`, `start-*`, `text-start`, …); arrows
  that point "forward" are mirrored with `rtl:-scale-x-100`. Arabic text uses
  IBM Plex Sans Arabic (see the end of `app/globals.css`), which English pages
  never download.
- **Chat assistant:** the client sends the active locale in the
  `Accept-Language` header; the server answers, and returns its error
  messages, in that language from the same Contentful knowledge.

### Translating Contentful content

Portfolio content is fetched with `en-US` on English pages and `ar-EG` on
Arabic pages. Contentful's configured fallback locale is `en-US`, so fields
without an Arabic translation fall back to their English value while translated
fields remain Arabic. If the configured Arabic locale is unavailable during
deployment, the fetch layer also retries the space default locale so the page
does not become empty.
To translate the content:

1. In Contentful, **Settings → Locales → Add locale**: Arabic, code `ar-EG`,
   fallback `English (United States)`.
2. In each content type, mark the user-facing text fields as **localized**
   (for example the hero headline, introduction and button labels, the About
   and Contact text, project names and descriptions, the professional title,
   location and availability message, and the site description).
3. Enter the Arabic text on the existing entries and publish them. Fields
   left empty in Arabic use the English value. Technology names, URLs and
   email addresses do not need translating.

## Security notes

- The chat API (`app/api/chat/route.ts`) rate-limits by client IP
  (`lib/chatbot/rate-limit.ts`) and enforces a request-size limit against the
  bytes actually read from the body, not just the `Content-Length` header.
  The rate limit is a best-effort, per-instance, in-memory guard — it is not
  a global quota across all serverless instances.
- Grok errors are logged server-side with only the HTTP status; the
  provider's free-text error message is never logged, since it can echo part
  of the request that produced the error.
- The assistant only ever answers from the same published Contentful content
  a visitor could already read on the page (see
  `lib/chatbot/knowledge.ts`); no other data source is exposed to it.

These notes describe what the code does; they are not a substitute for your
own security review before handling real user data.
