import { thirdContact } from "@/lib/third-contact";

/** Renders nothing while the third contact path is switched off. */
export function ThirdContact() {
  if (!thirdContact.enabled) return null;
  if (thirdContact.kind === "phone") {
    const phone = thirdContact.phone.trim();
    if (!phone) return null;
    return (
      <p className="form-alt">
        <a href={`tel:${phone}`}>{phone}</a>
      </p>
    );
  }
  const url = thirdContact.url.trim();
  if (!url) return null;
  return (
    <p className="form-alt">
      <a href={url}>Book a time</a>
    </p>
  );
}
