"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { LeadSourceFields } from "@/components/LeadSourceFields";
import { OptionalContextFields } from "@/components/OptionalContextFields";
import {
  OFFER_EMAIL,
  ORDER_AUTHORIZATION,
  TRUE_NORTH_COMPETITOR_HINT,
  TRUE_NORTH_COMPETITOR_LABEL,
  emptyOptionalContext,
  optionalContextPayload,
  submitOffer,
  validEmail,
  type OptionalContextValues,
} from "@/lib/offer";

type Fields = { name: string; email: string; website: string } & OptionalContextValues;
type Errors = Partial<Record<"name" | "email" | "website" | "authorized", string>>;
type Status = { kind: "idle" } | { kind: "invalid" } | { kind: "success" } | { kind: "error"; mailto: string };

const empty: Fields = { name: "", email: "", website: "", ...emptyOptionalContext };
const SUBJECT = "True North Audit order \u2014 10Point Studios";

function validate(fields: Fields, authorized: boolean): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = "Enter your name.";
  if (!fields.email.trim()) errors.email = "Enter your email.";
  else if (!validEmail(fields.email)) errors.email = "Enter a valid email.";
  if (!fields.website.trim()) errors.website = "Enter your website URL.";
  if (!authorized) errors.authorized = "Check this box to send your order.";
  return errors;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TrueNorthOrderForm() {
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
      ...optionalContextPayload(fields, TRUE_NORTH_COMPETITOR_LABEL),
      Authorization: ORDER_AUTHORIZATION,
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
        <label htmlFor="order-company">Company</label>
        <input
          id="order-company"
          name="_honey"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honey}
          onChange={(event) => setHoney(event.target.value)}
        />
      </div>
      <Field id="order-name" label="Name" error={errors.name}>
        <input
          id="order-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={fields.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "order-name-error" : undefined}
          onChange={(event) => set("name", event.target.value)}
        />
      </Field>
      <Field id="order-email" label="Email" error={errors.email}>
        <input
          id="order-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={fields.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "order-email-error" : undefined}
          onChange={(event) => set("email", event.target.value)}
        />
      </Field>
      <Field id="order-website" label="Website URL" error={errors.website}>
        <input
          id="order-website"
          name="website"
          type="text"
          inputMode="url"
          autoComplete="url"
          required
          value={fields.website}
          aria-invalid={errors.website ? true : undefined}
          aria-describedby={errors.website ? "order-website-error" : undefined}
          onChange={(event) => set("website", event.target.value)}
        />
      </Field>
      <OptionalContextFields
        idPrefix="order"
        values={fields}
        onChange={(key, value) => set(key, value)}
        competitorLabel={TRUE_NORTH_COMPETITOR_LABEL}
        competitorHint={TRUE_NORTH_COMPETITOR_HINT}
      />
      <div className="field check-field">
        <label className="check-label" htmlFor="order-authorized">
          <input
            id="order-authorized"
            name="authorized"
            type="checkbox"
            checked={authorized}
            required
            aria-invalid={errors.authorized ? true : undefined}
            aria-describedby={errors.authorized ? "order-authorized-error" : undefined}
            onChange={(event) => setAuthorized(event.target.checked)}
          />
          <span>{ORDER_AUTHORIZATION}</span>
        </label>
        {errors.authorized ? (
          <p className="field-error" id="order-authorized-error">
            {errors.authorized}
          </p>
        ) : null}
      </div>
      <button className="btn btn-accent btn-lg" type="submit" disabled={sending || !authorized}>
        {sending ? "Sending\u2026" : "Order the True North Audit"}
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
