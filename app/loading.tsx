/**
 * Route-level streaming. The App Router automatically wraps the route segment
 * in a `<Suspense>` whose fallback is this file, so the instant the navigation
 * starts the user sees this — then the real page streams in to replace it.
 */
export default function Loading() {
  return (
    <main className="page">
      <h1>Streaming rendering</h1>
      <p className="lead">Loading route… (this is <code>app/loading.tsx</code>)</p>
      <section className="grid">
        <div className="widget widget--loading">
          <span className="shimmer" />
        </div>
        <div className="widget widget--loading">
          <span className="shimmer" />
        </div>
        <div className="widget widget--loading">
          <span className="shimmer" />
        </div>
      </section>
    </main>
  )
}
