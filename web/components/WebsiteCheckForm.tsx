"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { LeadSourceFields } from "@/components/LeadSourceFields";
import { OptionalContextFields } from "@/components/OptionalContextFields";
import {
  AUDIENCE_HINT,
  FREE_CHECK_AUTHORIZATION,
  FREE_CHECK_LABELS,
  OFFER_EMAIL,
  emptyOptionalContext,
  optionalContextPayload,
  submitOffer,
  validEmail,
  type OptionalContextValues,
} from "@/lib/offer";

type Fields = {
  name: string;
  email: string;
  website: string;
  businessType: string;
  audience: string;
  goal: string;
} & OptionalContextValues;

type Errors = Partial<Record<"name" | "email" | "website" | "businessType" | "audience" | "goal" | "authorized", string>>;
type Status = { kind: "idle" } | { kind: "invalid" } | { kind: "success" } | { kind: "error"; mailto: string };

const empty: Fields = {
  name: "",
  email: "",
  website: "",
  businessType: "",
  audience: "",
  goal: "",
  ...emptyOptionalContext,
};
const SUBJECT = "Free Website Check request \u2014 10Point Studios";

function validate(fields: Fields, authorized: boolean): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = "Enter your name.";
  if (!fields.email.trim()) errors.email = "Enter your email.";
  else if (!validEmail(fields.email)) errors.email = "Enter a valid email.";
  if (!fields.website.trim()) errors.website = "Enter your website URL.";
  if (!fields.businessType.trim()) errors.businessType = "Enter your business type.";
  if (!fields.audience.trim()) errors.audience = "Tell us who the site is for.";
  if (!fields.goal.trim()) errors.goal = "Tell us your biggest goal for the site.";
  if (!authorized) errors.authorized = "Check this box to send your request.";
  return errors;
}

function describedBy(id: string, hint: boolean, error?: string) {
  const ids = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint ? (
        <p className="field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function WebsiteCheckForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [authorized, setAuthorized] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [sending, setSending] = useState(false);
  const [honey, setHoney] = useState("");
  const statusId = useId();

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(fields, authorized);
    setErrors(nextErrors);
    if (!authorized || Object.keys(nextErrors).length > 0) {
      setStatus({ kind: "invalid" });
      return;
    }

    const payload = {
      Name: fields.name.trim(),
      Email: fields.email.trim(),
      "Website URL": fields.website.trim(),
      "Business type": fields.businessType.trim(),
      [FREE_CHECK_LABELS.audience]: fields.audience.trim(),
      [FREE_CHECK_LABELS.goal]: fields.goal.trim(),
      ...optionalContextPayload(fields),
      Authorization: FREE_CHECK_AUTHORIZATION,
      Confirmed: "yes",
    };

    setSending(true);
    setStatus({ kind: "idle" });
    const result = await submitOffer(payload, SUBJECT, honey, fields.email.trim());
    setSending(false);
    if (result.ok) {
      setFields(empty);
      setAuthorized(false);
      setErrors({});
      setStatus({ kind: "success" });
      window.location.assign("/thanks/");
      return;
    }
    if (result.reason === "missing") {
      window.location.href = result.mailto;
    }
    setStatus({ kind: "error", mailto: result.mailto });
  }

  const statusText =
    status.kind === "invalid"
      ? "Check the highlighted fields."
      : status.kind === "success"
        ? "Thanks, your message is in. We\u2019ll reply within 1 business day."
        : "";

  return (
    <form className="form glass-dark reveal" action="#" method="post" noValidate onSubmit={onSubmit}>
      <LeadSourceFields />
      <div className="hp" aria-hidden="true">
        <label htmlFor="check-company">Company</label>
        <input
          id="check-company"
          name="_honey"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honey}
          onChange={(event) => setHoney(event.target.value)}
        />
      </div>
      <Field id="check-name" label={FREE_CHECK_LABELS.name} error={errors.name}>
        <input
          id="check-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={fields.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "check-name-error" : undefined}
          onChange={(event) => set("name", event.target.value)}
        />
      </Field>
      <Field id="check-email" label={FREE_CHECK_LABELS.email} error={errors.email}>
        <input
          id="check-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={fields.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "check-email-error" : undefined}
          onChange={(event) => set("email", event.target.value)}
        />
      </Field>
      <Field id="check-website" label={FREE_CHECK_LABELS.website} error={errors.website}>
        <input
          id="check-website"
          name="website"
          type="text"
          inputMode="url"
          autoComplete="url"
          required
          value={fields.website}
          aria-invalid={errors.website ? true : undefined}
          aria-describedby={errors.website ? "check-website-error" : undefined}
          onChange={(event) => set("website", event.target.value)}
        />
      </Field>
      <Field id="check-business-type" label={FREE_CHECK_LABELS.businessType} error={errors.businessType}>
        <input
          id="check-business-type"
          name="business_type"
          type="text"
          autoComplete="organization"
          required
          value={fields.businessType}
          aria-invalid={errors.businessType ? true : undefined}
          aria-describedby={errors.businessType ? "check-business-type-error" : undefined}
          onChange={(event) => set("businessType", event.target.value)}
        />
      </Field>
      <Field id="check-audience" label={FREE_CHECK_LABELS.audience} error={errors.audience} hint={AUDIENCE_HINT}>
        <input
          id="check-audience"
          name="audience"
          type="text"
          required
          value={fields.audience}
          aria-invalid={errors.audience ? true : undefined}
          aria-describedby={describedBy("check-audience", true, errors.audience)}
          onChange={(event) => set("audience", event.target.value)}
        />
      </Field>
      <Field id="check-goal" label={FREE_CHECK_LABELS.goal} error={errors.goal}>
        <textarea
          id="check-goal"
          name="goal"
          required
          value={fields.goal}
          aria-invalid={errors.goal ? true : undefined}
          aria-describedby={errors.goal ? "check-goal-error" : undefined}
          onChange={(event) => set("goal", event.target.value)}
        />
      </Field>
      <OptionalContextFields idPrefix="check" values={fields} onChange={(key, value) => set(key, value)} />
      <div className="field check-field">
        <label className="check-label" htmlFor="check-authorized">
          <input
            id="check-authorized"
            name="authorized"
            type="checkbox"
            checked={authorized}
            required
            aria-invalid={errors.authorized ? true : undefined}
            aria-describedby={errors.authorized ? "check-authorized-error" : undefined}
            onChange={(event) => setAuthorized(event.target.checked)}
          />
          <span>{FREE_CHECK_AUTHORIZATION}</span>
        </label>
        {errors.authorized ? (
          <p className="field-error" id="check-authorized-error">
            {errors.authorized}
          </p>
        ) : null}
      </div>
      <button className="btn btn-accent btn-lg" type="submit" disabled={sending || !authorized}>
        {sending ? "Sending\u2026" : "Get my Free Website Check"}
      </button>
      <p className="form-help">We reply within 1 business day. Your details are only used to reply to you.</p>
      <p className={status.kind === "idle" ? "form-status" : "form-status is-set"} id={statusId} role="status">
        {status.kind === "error" ? (
          <>
            That didn{"\u2019"}t send. Try again, or email us at <a href={status.mailto}>{OFFER_EMAIL}</a>.
          </>
        ) : (
          statusText
        )}
      </p>
    </form>
  );
}
