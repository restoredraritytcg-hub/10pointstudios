/**
 * Draft for legal review before this copy is treated as final.
 * Review notes stay in this comment and in the pull request. They are not rendered.
 */
import { PageShell } from "@/components/SiteChrome";
import { PageHero, Section } from "@/components/InnerPages";
import { pageMeta } from "@/lib/meta";
import { STUDIO_EMAIL } from "@/lib/site";

const path = "/accessibility/";

export const metadata = pageMeta({
  title: "Accessibility | 10Point Studios",
  description: "How to use the 10Point Studios website, and how to tell us if a page gets in the way.",
  path,
});

export default function AccessibilityPage() {
  return (
    <PageShell>
      <PageHero
        kicker="10Point Studios"
        title="Accessibility"
        intro="What this website provides, and how to reach us if something gets in the way."
        crumbs={[
          { href: "/", label: "Home" },
          { href: path, label: "Accessibility" },
        ]}
      />
      <Section>
        <p>Last updated: 16 December 2026.</p>

        <h2>This website</h2>
        <p>
          10Point Studios wants people to be able to read this website and send an inquiry. Pages are in
          English. A skip link at the start of each page moves to the main content. Form fields on the
          contact form, the Free Website Check form, and the True North Audit order form have visible
          labels. Work images include a text alternative. If a form does not send, the page offers email
          as another way to write.
        </p>

        <h2>Tell us about a barrier</h2>
        <p>
          If a page is hard to use, email <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>. Name the
          page and what you were trying to do. We reply within 1 business day.
        </p>
      </Section>
    </PageShell>
  );
}
