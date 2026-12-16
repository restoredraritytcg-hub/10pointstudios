import { permittedTestimonials, testimonials, type Testimonial } from "@/lib/testimonials";

/** Renders nothing until a written, client-approved quote is added to the list. */
export function Testimonials({ entries = testimonials }: { entries?: readonly Testimonial[] }) {
  const visible = permittedTestimonials(entries);
  if (visible.length === 0) return null;
  return (
    <section className="client-notes" aria-label="Client notes">
      {visible.map((entry) => (
        <blockquote key={`${entry.attribution}:${entry.quote}`}>
          <p>{entry.quote}</p>
          <footer>{entry.attribution}</footer>
        </blockquote>
      ))}
    </section>
  );
}
