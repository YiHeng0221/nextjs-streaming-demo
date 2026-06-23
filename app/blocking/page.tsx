import { getWidget } from '@/lib/data'

export const dynamic = 'force-dynamic'

/**
 * The anti-pattern, for contrast. This whole component is `async` and awaits
 * all three widgets *before returning any JSX*, with no `<Suspense>` boundary.
 * Result: the browser gets nothing — a blank screen — until the slowest fetch
 * (~3s, ~5s total since these await sequentially) finishes, then everything
 * appears at once. Open this route and compare the feel with the home page.
 */
export default async function BlockingPage() {
  const renderStartedAt = new Date().toLocaleTimeString('en-GB', { hour12: false })
  const fast = await getWidget('Fast (0.5s)', 500)
  const medium = await getWidget('Medium (1.5s)', 1500)
  const slow = await getWidget('Slow (3s)', 3000)

  return (
    <main className="page">
      <h1>Blocking rendering (no streaming)</h1>
      <p className="lead">
        This page started rendering at <strong>{renderStartedAt}</strong> but sent nothing until all
        three awaits finished. Notice the blank wait before anything showed up.
      </p>

      <section className="grid">
        {[fast, medium, slow].map((data) => (
          <article key={data.label} className="widget widget--ready">
            <h3>{data.label}</h3>
            <p>
              Resolved after <strong>{data.delayMs} ms</strong>
            </p>
            <time>ready at {data.readyAt}</time>
          </article>
        ))}
      </section>

      <p className="hint">
        ⛔ All three <em>ready at</em> times are close together and the page appeared only after the
        last one — the user stared at a blank screen the whole time.
      </p>
    </main>
  )
}
