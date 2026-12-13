import type { Metadata } from "next";
import { Banner, CallToAction } from "@/components/studio";
import { Openings } from "@/components/openings";

export const metadata: Metadata = {
  title: "Careers",
  description: "Explore remote engineering roles in AI, data, and infrastructure at 3P Trades.",
};

const benefits = [
  ["Remote first", "Work from home with flexible hours across time zones."],
  ["Competitive pay", "Compensation reflects your experience, with regular salary reviews."],
  ["Learning budget", "Use your annual allowance for courses, certifications, and conferences."],
  ["Health and wellness", "Get access to health coverage and wellness programs."],
  ["AI evaluation", "Evaluate new models and put them to work on complex engineering problems."],
  ["Mentorship", "Plan your next career move with guidance from experienced engineers."],
];

export default function CareersPage() {
  return (
    <>
      <Banner image="network" label="Careers" heading={<>Build <em>with us.</em></>}>
        Build AI agents, knowledge graphs, and the infrastructure that connects them to real workflows.
      </Banner>
      <Openings />
      <section className="studio-panel">
        <div className="wrap block-space">
          <p className="eyebrow">Benefits</p>
          <h2>Life at <em>3P Trades.</em></h2>
          <div className="benefits">
            {benefits.map(([title, body]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CallToAction hiring />
    </>
  );
}
