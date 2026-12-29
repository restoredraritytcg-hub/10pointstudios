/**
 * Draft for legal review before this copy is treated as final.
 * Review notes stay in this comment and in the pull request. They are not rendered.
 */
import { PageShell } from "@/components/SiteChrome";
import { PageHero, Section } from "@/components/InnerPages";
import { pageMeta } from "@/lib/meta";
import { STUDIO_EMAIL } from "@/lib/site";

const path = "/terms/";

export const metadata = pageMeta({
  title: "Terms | 10Point Studios",
  description: "Terms for using the 10Point Studios website and sending an inquiry.",
  path,
});

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero
        kicker="10Point Studios"
        title="Terms"
        intro="How this website and its inquiry forms work."
        crumbs={[
          { href: "/", label: "Home" },
          { href: path, label: "Terms" },
        ]}
      />
      <Section>
        <p>Last updated: 16 December 2026.</p>

        <h2>Who we are</h2>
        <p>
          This website is operated by 10Point Studios, Scott Shipley{"\u2019"}s web and app studio, based in
          Conroe, Texas, and serving Conroe, The Woodlands, and Houston. Email:{" "}
          <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>.
        </p>

        <h2>This website</h2>
        <p>
          The site describes websites, apps, and managed maintenance, and it offers a Free Website Check
          and a True North Audit. What each of those includes is the description on the{" "}
          <a href="/website-check/">Website Check</a> page. Sending a form asks us to reply. It does not, by
          itself, start a project.
        </p>

        <h2>Messages you send</h2>
        <p>
          The contact form, the Free Website Check form, and the True North Audit order form send the
          fields on those forms to the studio inbox. Where a form includes an authorization checkbox,
          checking it is part of the request. We use what you send to reply, usually within 1 business day.
          How form information is handled is also described on the{" "}
          <a href="/privacy/">Privacy</a> page.
        </p>

        <h2>The site itself</h2>
        <p>
          Pages, writing, and the studio mark on this website belong to 10Point Studios. Names of client
          businesses appear because the work pages describe sites and apps the studio has built. Those
          names belong to the businesses they name.
        </p>

        <h2>Questions</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>.
        </p>
      </Section>
    </PageShell>
  );
}
