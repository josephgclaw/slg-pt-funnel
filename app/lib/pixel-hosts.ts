// Meta Pixel 2559980727754440 may only fire on these production hostnames.
// Anything else (*.vercel.app previews, localhost, 127.0.0.1, ...) is blocked.
export const PRODUCTION_PIXEL_HOSTS: readonly string[] = [
  "pt.soullabgym.com",
  "soullabgym.com",
  "fight.soullabgym.com",
];

// Lowercase, drop any port, drop a trailing dot. Takes the first value of a
// comma-separated header (e.g. x-forwarded-host with multiple proxies).
export function normalizeHostname(host: string | null | undefined): string {
  if (!host) return "";
  let h = host.split(",")[0].trim().toLowerCase();
  if (h.startsWith("[")) {
    // IPv6 literal, e.g. [::1]:3000
    const end = h.indexOf("]");
    h = end === -1 ? h : h.slice(0, end + 1);
  } else {
    h = h.replace(/:\d*$/, "");
  }
  return h.replace(/\.$/, "");
}

export function isProductionPixelHost(hostname: string | null | undefined): boolean {
  const h = normalizeHostname(hostname);
  return h !== "" && PRODUCTION_PIXEL_HOSTS.includes(h);
}

// Hostname of an incoming request, from x-forwarded-host (set by Vercel) or Host.
export function requestHostname(headers: { get(name: string): string | null }): string {
  return normalizeHostname(headers.get("x-forwarded-host") || headers.get("host"));
}
