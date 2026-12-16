/**
 * Manual Cloudflare Web Analytics site token.
 *
 * Disabled. Leave this empty. Scott copies the token from his Web Analytics
 * site in the Cloudflare dashboard. Do not invent one.
 *
 * Automatic injection cannot add the beacon while 10pointstudios.com is served
 * by GitHub Pages and is not proxied through Cloudflare. A manual snippet is
 * rendered only when a token is present. The CSP already allows the script.
 * Docs: https://developers.cloudflare.com/web-analytics/faq/
 */
export const CLOUDFLARE_WEB_ANALYTICS_TOKEN = "";

export function cloudflareWebAnalyticsToken(): string | undefined {
  const token = (process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN ?? CLOUDFLARE_WEB_ANALYTICS_TOKEN).trim();
  return token || undefined;
}
