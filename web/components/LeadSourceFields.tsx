"use client";

import { useEffect, useState } from "react";
import { leadSource, leadSourceFieldNames } from "@/lib/lead-source";

const empty = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  referrer: "",
};

/** Hidden source fields. Not a visible question. Values are filled from the URL and referrer. */
export function LeadSourceFields() {
  const [values, setValues] = useState(empty);

  useEffect(() => {
    const source = leadSource();
    setValues({
      utm_source: source.utm_source,
      utm_medium: source.utm_medium,
      utm_campaign: source.utm_campaign,
      referrer: source.referrer,
    });
  }, []);

  return (
    <>
      {leadSourceFieldNames.map((name) => (
        <input key={name} type="hidden" name={name} value={values[name]} readOnly />
      ))}
    </>
  );
}
