import { Suspense } from 'react'
import Widget, { WidgetSkeleton } from '@/components/Widget'

// Render per request (don't statically prerender), so the artificial delays
// happen at request time and you can watch the streaming live.
export const dynamic = 'force-dynamic'

export default function StreamingPage() {
  // This runs synchronously, so the page *shell* (everything outside the
  // Suspense boundaries) is flushed to the browser immediately — before any
  // widget has loaded. Note the timestamp: it's earlier than every widget.
  const shellRenderedAt = new Date().toLocaleTimeString('en-GB', { hour12: false })

  return (
    <main className="page">
      <h1>Streaming rendering</h1>
      <p className="lead">
        The shell rendered at <strong>{shellRenderedAt}</strong> and was sent right away. Each widget
        below sits behind its own <code>&lt;Suspense&gt;</code> boundary, so it streams in on its own
        as soon as its data resolves — fast ones don&apos;t wait for slow ones.
      </p>

      <section className="grid">
        <Suspense fallback={<WidgetSkeleton label="Fast (0.5s)" />}>
          <Widget label="Fast (0.5s)" delayMs={500} />
        </Suspense>

        <Suspense fallback={<WidgetSkeleton label="Medium (1.5s)" />}>
          <Widget label="Medium (1.5s)" delayMs={1500} />
        </Suspense>

        <Suspense fallback={<WidgetSkeleton label="Slow (3s)" />}>
          <Widget label="Slow (3s)" delayMs={3000} />
        </Suspense>
      </section>

      <p className="hint">
        💡 Compare each widget&apos;s <em>ready at</em> time with the shell time — they differ by
        roughly their delay, proving the page didn&apos;t block on them.
      </p>
    </main>
  )
}
