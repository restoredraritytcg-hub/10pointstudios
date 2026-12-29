import { PageShell } from "@/components/SiteChrome";
import { PageHero, Section } from "@/components/InnerPages";
import { serviceAreas, type ServiceAreaSlug } from "@/lib/service-areas";
import { serviceGraph } from "@/lib/schema";

export function ServiceAreaPage({ slug }: { slug: ServiceAreaSlug }) {
  const area = serviceAreas[slug];
  const crumbs = [
    { href: "/", label: "Home" },
    { href: area.path, label: area.kicker },
  ];
  return (
    <PageShell
      jsonLd={serviceGraph({
        serviceType: "Website and app design, development, and managed maintenance",
        path: area.path,
        name: area.h1,
        crumbs: [
          { name: "Home", path: "/" },
          { name: area.kicker, path: area.path },
        ],
      })}
    >
      <PageHero kicker={area.kicker} title={area.h1} crumbs={crumbs} />
      <Section>
        {area.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="case-links">
          <a className="btn btn-accent btn-lg" href="/website-check/">
            Get my free Website Check
          </a>
          <a className="btn btn-ghost" href="/#contact">
            Start a project
          </a>
          <a className="btn btn-ghost" href={area.caseHref}>
            {area.caseLabel}
          </a>
        </div>
      </Section>
    </PageShell>
  );
}
