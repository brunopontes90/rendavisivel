type Fbq = (...args: unknown[]) => void;

const STANDARD_EVENTS = new Set([
  "PageView",
  "ViewContent",
  "InitiateCheckout",
  "AddToCart",
  "Lead",
  "Purchase",
]);

export function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (!fbq) return;
  fbq(STANDARD_EVENTS.has(event) ? "track" : "trackCustom", event, params);
}
