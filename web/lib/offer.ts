import { leadSource } from "@/lib/lead-source";
import { FORMSUBMIT_ALIAS } from "@/lib/site";

/** Public address for this offer. The shared studio footer is unchanged. */
export const OFFER_EMAIL = "contact@10pointstudios.com";

/**
 * Same _cc default as the sitewide form. Kept here so these forms do not
 * import the studio endpoint.
 */
const CONTACT_CC = (process.env.NEXT_PUBLIC_CONTACT_CC ?? "restoredraritytcg@gmail.com").trim();

/** These two forms post to the same activated alias. The sitewide contact form keeps CONTACT_ENDPOINT. */
const OFFER_ENDPOINT = `https://formsubmit.co/ajax/${FORMSUBMIT_ALIAS}`;

export const FREE_CHECK_AUTHORIZATION =
  "I own this website, or I am authorized by its owner to request this check.";

export const ORDER_AUTHORIZATION =
  "By ordering the True North Audit, I confirm that I own the website listed, or I am authorized by its owner to approve this review. I authorize 10Point Studios to look only at what that website already shows to any visitor, including its SSL certificate, security headers, and any platform or version information the site already makes public. This is not a penetration test, vulnerability scan, or login or form testing, and it is not a review of the competitor sites we compare. Findings are a point-in-time look at those public basics. They are not a guarantee that the website is secure. Ordinary page requests may appear in the site's logs, analytics, or firewall.";

export const FREE_CHECK_LABELS = {
  name: "Name",
  email: "Email",
  website: "Website URL",
  businessType: "Business type",
  audience: "Who is the site for?",
  goal: "What's your biggest goal for the site?",
} as const;

export const AUDIENCE_HINT = "The audience or customers it should reach.";

export const OPTIONAL_CONTEXT_LABELS = {
  legend: "Tell us a little more (optional)",
  market: "Market or service area",
  competitors: "Competitor URLs",
  pains: "What customers struggle with",
  notFor: "Who it\u2019s not for",
  traffic: "Current traffic or leads",
  reviews: "Reviews link",
} as const;

export const OPTIONAL_CONTEXT_HINTS = {
  market: "City, region, or online.",
  competitors: "Two or three, one per line.",
  traffic: "If you know it.",
  reviews: "A Google Business Profile, or another reviews page.",
} as const;

/** Called out on the order form because the audit compares these sites. */
export const TRUE_NORTH_COMPETITOR_LABEL = "2 or 3 competitor URLs";

export const TRUE_NORTH_COMPETITOR_HINT =
  "One per line. Leave blank and we\u2019ll pick them with you.";

export type OptionalContextValues = {
  market: string;
  competitors: string;
  pains: string;
  notFor: string;
  traffic: string;
  reviews: string;
};

export const emptyOptionalContext: OptionalContextValues = {
  market: "",
  competitors: "",
  pains: "",
  notFor: "",
  traffic: "",
  reviews: "",
};

/** Readable FormSubmit keys. Blank answers stay in the payload. */
export function optionalContextPayload(
  values: OptionalContextValues,
  competitorKey: string = OPTIONAL_CONTEXT_LABELS.competitors,
): Record<string, string> {
  return {
    [OPTIONAL_CONTEXT_LABELS.market]: values.market.trim(),
    [competitorKey]: values.competitors.trim(),
    [OPTIONAL_CONTEXT_LABELS.pains]: values.pains.trim(),
    [OPTIONAL_CONTEXT_LABELS.notFor]: values.notFor.trim(),
    [OPTIONAL_CONTEXT_LABELS.traffic]: values.traffic.trim(),
    [OPTIONAL_CONTEXT_LABELS.reviews]: values.reviews.trim(),
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validEmail(value: string) {
  return EMAIL_PATTERN.test(value.trim());
}

export function offerMailto(subject: string, body: string) {
  const cc = CONTACT_CC ? `cc=${encodeURIComponent(CONTACT_CC)}&` : "";
  return `mailto:${OFFER_EMAIL}?${cc}subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function accepted(data: { success?: unknown; message?: unknown }) {
  if (String(data.success) === "true") return true;
  const message = String(data.message ?? "").toLowerCase();
  // FormSubmit queues the first submissions and emails an activation link.
  return message.includes("activation") || message.includes("activate form");
}

/**
 * Posts these offer forms to the activated FormSubmit alias. Returns a mailto
 * draft for OFFER_EMAIL when the request fails.
 * Callers must refuse to call this until the required authorization box is checked.
 */
export type OfferResult =
  | { ok: true; mailto: string }
  | { ok: false; mailto: string; reason: "missing" | "rejected" };

export async function submitOffer(
  fields: Record<string, string>,
  subject: string,
  honey: string,
  replyTo: string,
): Promise<OfferResult> {
  const body = Object.entries(fields)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
  const mailto = offerMailto(subject, body);
  if (!OFFER_ENDPOINT) {
    return { ok: false, mailto, reason: "missing" };
  }
  try {
    const response = await fetch(OFFER_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...fields,
        _subject: subject,
        _template: "table",
        _captcha: "true",
        _honey: honey,
        ...(CONTACT_CC ? { _cc: CONTACT_CC } : {}),
        _replyto: replyTo,
        ...leadSource(),
      }),
    });
    const data = (await response.json().catch(() => null)) as {
      success?: unknown;
      message?: unknown;
    } | null;
    if (!response.ok || !data || !accepted(data)) {
      return { ok: false, mailto, reason: "rejected" };
    }
    return { ok: true, mailto };
  } catch {
    return { ok: false, mailto, reason: "rejected" };
  }
}
