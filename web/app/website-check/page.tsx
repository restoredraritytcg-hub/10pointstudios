import { PageShell } from "@/components/SiteChrome";
import { PageHero, Section } from "@/components/InnerPages";
import { Testimonials } from "@/components/Testimonials";
import { ThirdContact } from "@/components/ThirdContact";
import { TrueNorthOrderForm } from "@/components/TrueNorthOrderForm";
import { WebsiteCheckForm } from "@/components/WebsiteCheckForm";
import { pageMeta } from "@/lib/meta";
import { servicePages, trueNorth } from "@/lib/pages";
import { serviceGraph } from "@/lib/schema";

const page = servicePages["website-check"];

const crumbs = [
  { href: "/", label: "Home" },
  { href: page.path, label: "Website Check" },
];

export const metadata = pageMeta({
  title: page.title,
  description: page.description,
  path: page.path,
});

function EmailText({ text }: { text: string }) {
  const email = trueNorth.contactEmail;
  const index = text.indexOf(email);
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <a href={`mailto:${email}`}>{email}</a>
      {text.slice(index + email.length)}
    </>
  );
}

function CompareCell({ value }: { value: string }) {
  const lead = "Lead section:";
  if (!value.startsWith(lead)) return value;
  return (
    <>
      <strong>{lead}</strong>
      {value.slice(lead.length)}
    </>
  );
}

export default function WebsiteCheckPage() {
  return (
    <PageShell
      jsonLd={serviceGraph({
        serviceType: page.serviceType,
        path: page.path,
        name: page.h1,
        crumbs: [
          { name: "Home", path: "/" },
          { name: "Website Check", path: page.path },
        ],
        faq: trueNorth.faqs,
      })}
    >
      <PageHero kicker={trueNorth.eyebrow} title={page.h1} intro={trueNorth.subhead} crumbs={crumbs} />

      <Section>
        <div className="hero-cta">
          <a className="btn btn-accent btn-lg" href="#free-check-form">
            {trueNorth.primary}
          </a>
          <p className="form-help">
            <em>{trueNorth.noObligation}</em>
          </p>
        </div>
      </Section>

      <Section>
        <h2>{trueNorth.problemTitle}</h2>
        <ul>
          {trueNorth.problems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{trueNorth.problemClose}</p>
      </Section>

      <Section id="true-north">
        <h2>Two ways to start</h2>
        <div className="table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col"></th>
                {trueNorth.columns.map((col) => (
                  <th scope="col" key={col}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {trueNorth.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.free}</td>
                  <td>
                    <CompareCell value={row.audit} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{trueNorth.creditNote}</p>
      </Section>

      <Section>
        <h2>{trueNorth.howItWorksTitle}</h2>
        <ol className="steps">
          {trueNorth.steps.map((step, index) => (
            <li className="reveal" key={step.title}>
              <span className="step-index">{String(index + 1).padStart(2, "0")}</span>
              <p>
                <strong>{step.title}</strong> {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <h2>{trueNorth.creditTitle}</h2>
        <p>
          <strong>{trueNorth.creditLead}</strong>
        </p>
        <p>{trueNorth.creditBody}</p>
      </Section>

      <Section>
        <h2>{trueNorth.whoTitle}</h2>
        <ul>
          {trueNorth.who.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section>
        <h2>{trueNorth.whyTitle}</h2>
        <p className="about-body">{trueNorth.why}</p>
        <p>
          <EmailText text={trueNorth.where} />
        </p>
      </Section>

      <Section>
        <h2>FAQ</h2>
        <dl className="faq">
          {trueNorth.faqs.map((item) => (
            <div key={item.q}>
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section dark id="true-north-order">
        <h2>Order the True North Audit</h2>
        <TrueNorthOrderForm />
        <Testimonials />
        <ThirdContact />
      </Section>

      <Section dark id="free-check-form">
        <h2>{trueNorth.finalTitle}</h2>
        <p>{trueNorth.finalBody}</p>
        <WebsiteCheckForm />
        <Testimonials />
        <ThirdContact />
        <p className="form-alt">
          <em>
            <EmailText text={trueNorth.questions} />
          </em>
        </p>
      </Section>
    </PageShell>
  );
}
