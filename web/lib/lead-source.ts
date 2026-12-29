/** UTM and referrer values from the current page, for FormSubmit lead fields. */
const SOURCE_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;

export type LeadSourceFields = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  referrer: string;
  landing_page?: string;
  utm_content?: string;
  utm_term?: string;
};

const emptySource = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  referrer: "",
};

/**
 * Always includes utm_source, utm_medium, utm_campaign, and referrer, even when
 * blank, so the form email shows the source. Extra campaign tags and the
 * landing page are included when the browser has them.
 */
export function leadSource(): LeadSourceFields {
  if (typeof window === "undefined") return { ...emptySource };
  const params = new URLSearchParams(window.location.search);
  const out: LeadSourceFields = {
    utm_source: params.get("utm_source")?.trim() ?? "",
    utm_medium: params.get("utm_medium")?.trim() ?? "",
    utm_campaign: params.get("utm_campaign")?.trim() ?? "",
    referrer: document.referrer.trim(),
    landing_page: window.location.href,
  };
  for (const key of ["utm_content", "utm_term"] as const) {
    const value = params.get(key)?.trim();
    if (value) out[key] = value;
  }
  return out;
}

export const leadSourceFieldNames = [...SOURCE_KEYS, "referrer"] as const;
