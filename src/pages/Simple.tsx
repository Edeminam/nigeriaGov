import { Button } from "@nigerian-design-system/react";
import { PageHero } from "../components/ui";

const COPY: Record<string, { title: string; body: string[] }> = {
  privacy: {
    title: "Privacy policy",
    body: [
      "This portal does not ask you to create an account and does not collect personal information to browse its pages.",
      "Services linked from this portal are provided by the responsible ministry or agency on its own website, under its own privacy policy.",
    ],
  },
  accessibility: {
    title: "Accessibility",
    body: [
      "This portal is built on the Nigerian Design System and aims to meet WCAG 2.2 level AA.",
      "All pages can be used with a keyboard, work with screen readers, and respect your device's reduced-motion setting.",
    ],
  },
  terms: {
    title: "Terms of use",
    body: ["Information on this portal is provided for general guidance. Always confirm requirements with the responsible agency before you apply for a service."],
  },
};

export function InfoPage({ kind }: { kind: keyof typeof COPY }) {
  const c = COPY[kind];
  return (
    <>
      <PageHero eyebrow="Nigeria.gov.ng" title={c.title} intro={c.body[0]} crumbs={[{ label: "Home", to: "/" }, { label: c.title }]} />
      <section className="ng-section ng-section--flush-top">
        <div className="ng-container ng-prose">
          {c.body.slice(1).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <section className="ng-section ng-notfound">
      <div className="ng-container">
        <p className="ng-notfound__code">404</p>
        <h1 className="ng-h1">We couldn't find that page.</h1>
        <p className="ng-lead">It may have moved. Try searching the portal or return to the home page.</p>
        <Button variant="primary" href="/">
          Go to the home page
        </Button>
      </div>
    </section>
  );
}
