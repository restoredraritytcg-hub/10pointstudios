import { cloudflareWebAnalyticsToken } from "@/lib/analytics";

/**
 * Manual beacon from https://developers.cloudflare.com/web-analytics/faq/
 * Rendered only when a site token is configured. The token is not invented here.
 */
export function CloudflareAnalytics() {
  const token = cloudflareWebAnalyticsToken();
  if (!token) return null;
  return (
    <script
      type="module"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token })}
    />
  );
}
