// Used as the rate limit key. Set TRUSTED_IP_HEADER to the header your host
// fills in with the visitor's IP (for example "cf-connecting-ip" behind
// Cloudflare). Without it, the last x-forwarded-for entry is used: that is the
// one added by the proxy in front of the app, so a visitor cannot choose it.
// With no proxy at all, the header can still be faked.
export function getClientIp(request: Request) {
  const header = process.env.TRUSTED_IP_HEADER || "x-forwarded-for";

  return request.headers.get(header)?.split(",").pop()?.trim() || "unknown";
}
