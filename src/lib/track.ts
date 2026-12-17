/**
 * Optional analytics. No-op unless window.gtag exists.
 * Never pass personal data (name, phone, message) in props.
 */
type TrackEvent =
  | "lot_select" | "lot_deselect" | "map_zoom" | "wa_click";

export function track(event: TrackEvent, props: Record<string, string | number | boolean> = {}): void {
  try {
    const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    if (typeof gtag === "function") gtag("event", event, props);
  } catch {
    /* ignore */
  }
}
