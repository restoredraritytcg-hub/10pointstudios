import { PageShell } from "@/components/SiteChrome";
import { PageHero, Section, WorkTeasers } from "@/components/InnerPages";
import {
  maintenanceFaqs,
  maintenanceFirstLook,
  maintenanceLead,
  maintenanceRequest,
  maintenanceWhere,
  maintenanceWork,
} from "@/lib/maintenance-copy";
import { pageMeta } from "@/lib/meta";
import { servicePages } from "@/lib/pages";
import { serviceGraph } from "@/lib/schema";

const page = servicePages["website-maintenance"];

const crumbs = [
  { href: "/", label: "Home" },
  { href: page.path, label: "Maintenance" },
];

export const metadata = pageMeta({
  title: page.title,
  description: page.description,
  path: page.path,
});

export default function WebsiteMaintenancePage() {
  return (
    <PageShell
      jsonLd={serviceGraph({
        serviceType: page.serviceType,
        path: page.path,
        name: page.h1,
        crumbs: [
          { name: "Home", path: "/" },
          { name: "Maintenance", path: page.path },
        ],
        faq: maintenanceFaqs,
      })}
    >
      <PageHero kicker="Maintenance" title={page.h1} crumbs={crumbs} />
      <Section>
        <h2>What{"\u2019"}s covered</h2>
        <p>{page.covered}</p>
        {maintenanceLead.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h2>How requests work</h2>
        {maintenanceRequest.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h2>Work the studio still maintains</h2>
        {maintenanceWork.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h2>Where we work</h2>
        {maintenanceWhere.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h2>A first look</h2>
        {maintenanceFirstLook.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>{page.reply}</p>
        <div className="case-links">
          <a className="btn btn-accent btn-lg" href="/website-check/">
            Get my free Website Check
          </a>
          <a className="btn btn-ghost" href="/#contact">
            Start a project
          </a>
        </div>
      </Section>
      <Section>
        <h2>FAQ</h2>
        <dl className="faq">
          {maintenanceFaqs.map((item) => (
            <div key={item.q}>
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section dark>
        <h2>Related work</h2>
        <WorkTeasers slugs={page.workSlugs} />
      </Section>
    </PageShell>
  );
}
