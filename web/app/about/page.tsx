import { PageShell } from "@/components/SiteChrome";
import { PageHero, Section } from "@/components/InnerPages";
import { about } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { STUDIO_EMAIL } from "@/lib/site";

const path = "/about/";

export const metadata = pageMeta({
  title: "About | 10Point Studios",
  description:
    "10Point Studios is led by Scott Shipley and is based in Conroe, Texas, serving Conroe, The Woodlands, and Houston.",
  path,
});

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        kicker={about.eyebrow}
        title={about.title}
        crumbs={[
          { href: "/", label: "Home" },
          { href: path, label: "About" },
        ]}
      />
      <Section>
        <p>{about.body}</p>
        <p>10Point Studios is based in Conroe, Texas, and serves Conroe, The Woodlands, and Houston. The studio also works with clients remotely.</p>
        <p>
          Email <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>. We reply within 1 business day.
        </p>
        <div className="case-links">
          <a className="btn btn-accent btn-lg" href="/work/">
            See the work
          </a>
          <a className="btn btn-ghost" href="/#contact">
            Start a project
          </a>
        </div>
      </Section>
    </PageShell>
  );
}
