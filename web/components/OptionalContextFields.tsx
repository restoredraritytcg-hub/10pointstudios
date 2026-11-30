"use client";

import type { ReactNode } from "react";
import {
  OPTIONAL_CONTEXT_HINTS,
  OPTIONAL_CONTEXT_LABELS,
  type OptionalContextValues,
} from "@/lib/offer";

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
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
    </div>
  );
}

export function OptionalContextFields({
  idPrefix,
  values,
  onChange,
  competitorLabel = OPTIONAL_CONTEXT_LABELS.competitors,
  competitorHint = OPTIONAL_CONTEXT_HINTS.competitors,
}: {
  idPrefix: string;
  values: OptionalContextValues;
  onChange: (key: keyof OptionalContextValues, value: string) => void;
  competitorLabel?: string;
  competitorHint?: string;
}) {
  const marketId = `${idPrefix}-market`;
  const competitorsId = `${idPrefix}-competitors`;
  const painsId = `${idPrefix}-pains`;
  const notForId = `${idPrefix}-not-for`;
  const trafficId = `${idPrefix}-traffic`;
  const reviewsId = `${idPrefix}-reviews`;

  return (
    <details className="optional-set">
      <summary>{OPTIONAL_CONTEXT_LABELS.legend}</summary>
      <fieldset>
        <legend className="sr-only">{OPTIONAL_CONTEXT_LABELS.legend}</legend>
        <Field id={marketId} label={OPTIONAL_CONTEXT_LABELS.market} hint={OPTIONAL_CONTEXT_HINTS.market}>
          <input
            id={marketId}
            name="market"
            type="text"
            value={values.market}
            aria-describedby={`${marketId}-hint`}
            onChange={(event) => onChange("market", event.target.value)}
          />
        </Field>
        <Field id={competitorsId} label={competitorLabel} hint={competitorHint}>
          <textarea
            id={competitorsId}
            name="competitors"
            className="short"
            rows={3}
            value={values.competitors}
            aria-describedby={`${competitorsId}-hint`}
            onChange={(event) => onChange("competitors", event.target.value)}
          />
        </Field>
        <Field id={painsId} label={OPTIONAL_CONTEXT_LABELS.pains}>
          <textarea
            id={painsId}
            name="pains"
            className="short"
            rows={2}
            value={values.pains}
            onChange={(event) => onChange("pains", event.target.value)}
          />
        </Field>
        <Field id={notForId} label={OPTIONAL_CONTEXT_LABELS.notFor}>
          <textarea
            id={notForId}
            name="not_for"
            className="short"
            rows={2}
            value={values.notFor}
            onChange={(event) => onChange("notFor", event.target.value)}
          />
        </Field>
        <Field id={trafficId} label={OPTIONAL_CONTEXT_LABELS.traffic} hint={OPTIONAL_CONTEXT_HINTS.traffic}>
          <input
            id={trafficId}
            name="traffic"
            type="text"
            value={values.traffic}
            aria-describedby={`${trafficId}-hint`}
            onChange={(event) => onChange("traffic", event.target.value)}
          />
        </Field>
        <Field id={reviewsId} label={OPTIONAL_CONTEXT_LABELS.reviews} hint={OPTIONAL_CONTEXT_HINTS.reviews}>
          <input
            id={reviewsId}
            name="reviews"
            type="text"
            inputMode="url"
            value={values.reviews}
            aria-describedby={`${reviewsId}-hint`}
            onChange={(event) => onChange("reviews", event.target.value)}
          />
        </Field>
      </fieldset>
    </details>
  );
}
