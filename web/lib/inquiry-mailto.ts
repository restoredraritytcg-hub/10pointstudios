import { CONTACT_CC, STUDIO_EMAIL } from "@/lib/site";

/** Mailto fallback for the homepage contact form. */
export function inquiryMailto(fields: {
  name: string;
  email: string;
  need: string;
  message: string;
  website?: string;
  authorized?: boolean;
}) {
  const subject = encodeURIComponent(
    fields.need === "A free Website Check"
      ? "Free Website Check request \u2014 10Point Studios"
      : "Project inquiry \u2014 10Point Studios",
  );
  const extra = [
    `Name: ${fields.name.trim()}`,
    `Email: ${fields.email.trim()}`,
    `Need: ${fields.need}`,
    fields.website?.trim() ? `Website: ${fields.website.trim()}` : "",
    fields.authorized
      ? "Authorization: I own this website, or I am authorized by its owner to request this check. Checked: yes"
      : "",
    "",
    fields.message.trim(),
  ]
    .filter((line, index, all) => line !== "" || all[index - 1] !== "")
    .join("\n");
  const body = encodeURIComponent(extra);
  const cc = CONTACT_CC ? `cc=${encodeURIComponent(CONTACT_CC)}&` : "";
  return `mailto:${STUDIO_EMAIL}?${cc}subject=${subject}&body=${body}`;
}
