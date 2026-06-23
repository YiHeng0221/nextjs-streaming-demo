import { getWidget } from '@/lib/data'

/**
 * An async Server Component. React suspends while `getWidget` is pending, so
 * the nearest `<Suspense>` shows {@link WidgetSkeleton} until this resolves —
 * then the server streams this finished HTML into the already-sent page.
 */
export default async function Widget({ label, delayMs }: { label: string; delayMs: number }) {
  const data = await getWidget(label, delayMs)
  return (
    <article className="widget widget--ready">
      <h3>{data.label}</h3>
      <p>
        Resolved after <strong>{data.delayMs} ms</strong>
      </p>
      <time>ready at {data.readyAt}</time>
    </article>
  )
}

/** The fallback shown in place of a {@link Widget} while its data is pending. */
export function WidgetSkeleton({ label }: { label: string }) {
  return (
    <article className="widget widget--loading" aria-busy="true">
      <h3>{label}</h3>
      <p>streaming…</p>
      <span className="shimmer" />
    </article>
  )
}
