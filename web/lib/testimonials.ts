/** A quote may render only when a client approved that exact wording in writing. */
export type Testimonial = {
  quote: string;
  attribution: string;
  permission: "written";
};

/**
 * No quotes are shipped. Which clients can be quoted is unknown.
 * Do not invent or paraphrase a quote to fill this list.
 */
export const testimonials: readonly Testimonial[] = [];

export function permittedTestimonials(entries: readonly Testimonial[]): readonly Testimonial[] {
  return entries.filter(
    (entry) => entry.permission === "written" && entry.quote.trim().length > 0 && entry.attribution.trim().length > 0,
  );
}
