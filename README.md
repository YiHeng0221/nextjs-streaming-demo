# Next.js Streaming Rendering Demo

A minimal, self-contained demo of **streaming server rendering** with the Next.js App Router
(React Suspense). It shows how a page can send its shell to the browser immediately and then stream
in slower pieces independently, instead of blocking on the slowest data.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

Then watch the two routes:

| Route        | What it shows                                                                 |
| ------------ | ----------------------------------------------------------------------------- |
| `/`          | **Streaming** — shell appears instantly; widgets pop in at 0.5s / 1.5s / 3s.  |
| `/blocking`  | **Contrast** — blank screen until *all* data resolves, then everything at once. |

> Tip: the streaming effect is most obvious on a fresh (uncached) load. Each widget prints a
> `ready at` timestamp — compare it to the shell's render time to see they resolved independently.

## How it works

```
app/
├─ layout.tsx          # static shell + nav, sent first
├─ page.tsx            # streaming page: 3 independent <Suspense> boundaries
├─ loading.tsx         # route-level streaming fallback (auto-wraps the segment)
└─ blocking/page.tsx   # the anti-pattern: awaits everything before rendering
components/
└─ Widget.tsx          # async Server Component + its skeleton fallback
lib/
└─ data.ts             # getWidget(): simulates a slow fetch via setTimeout
```

The three ideas this demonstrates:

1. **Async Server Components.** `Widget` is an `async` component that `await`s its data. While the
   promise is pending, React *suspends* that subtree.

2. **`<Suspense>` boundaries = streaming units.** Each `Widget` has its own boundary with a skeleton
   fallback. The server flushes the shell + all fallbacks first, then streams each widget's real HTML
   in as its data resolves — so the 0.5s widget shows up long before the 3s one. There is **no
   client-side waterfall**; the fetches run on the server in parallel.

3. **`loading.tsx`.** The App Router automatically wraps a route segment in a `<Suspense>` whose
   fallback is `loading.tsx`, giving you an instant route-level loading UI for free.

`export const dynamic = 'force-dynamic'` is set on the pages so the simulated delays happen per
request (not baked in at build time), letting you watch streaming live.

### Why streaming matters

- **Faster TTFB / FCP** — the user sees the shell and layout immediately instead of waiting for the
  slowest query.
- **No all-or-nothing blocking** — one slow widget can't hold the whole page hostage.
- **Better Core Web Vitals & perceived performance** — meaningful content paints early.

## Stack

- Next.js 14 (App Router) · React 18 · TypeScript
