/**
 * Google Search Console HTML-tag verification.
 *
 * Disabled. Leave this empty until Scott pastes the content token from his
 * own Search Console property. Do not invent a token. While this is empty,
 * the verification meta tag is omitted.
 */
export const GOOGLE_SITE_VERIFICATION = "";

export function googleSiteVerification(): string | undefined {
  const token = (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? GOOGLE_SITE_VERIFICATION).trim();
  return token || undefined;
}
