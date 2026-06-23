/**
 * Simulates a slow data source (DB query, upstream API, etc.) by resolving
 * after `delayMs`. In a real app this would be `fetch(...)` or an ORM call —
 * the streaming behaviour is identical; only the source of the latency differs.
 *
 * @param label   Human-readable name for the widget being loaded.
 * @param delayMs How long the "fetch" takes before resolving.
 * @returns The label, the delay, and the wall-clock time it became ready —
 *          the timestamp is what proves each widget resolved independently.
 */
export async function getWidget(
  label: string,
  delayMs: number,
): Promise<{ label: string; delayMs: number; readyAt: string }> {
  await new Promise((resolve) => setTimeout(resolve, delayMs))
  return {
    label,
    delayMs,
    readyAt: new Date().toLocaleTimeString('en-GB', { hour12: false }),
  }
}
