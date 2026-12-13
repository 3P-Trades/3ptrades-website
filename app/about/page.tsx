import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/designs/site";
import { ArrowUpRight } from "lucide-react";
import { Banner, CallToAction } from "@/components/studio";

export const metadata: Metadata = {
  title: "About",
  description: "How 3P Trades modernizes enterprise workflows with AI agents, shared context, knowledge graphs, and human oversight.",
};

const principles = [
  ["Map the workflow", "We trace a real request through existing applications to find the handoffs that slow people down."],
  ["Define the agent’s context", "We map business terms to records and relationships in a knowledge graph. Each agent gets the context and permissions its task requires."],
  ["Test before release", "We compare a proposed agent with its published version on the same set of questions, including cases where it should ask a person for help."],
  ["Track decisions and costs", "We record which tools an agent used, what it cost, who approved the action, and whether the change took effect."],
];

export default function AboutPage() {
  return (
    <>
      <Banner image="wave" label="About us" heading={<>We’re <em>3P Trades.</em></>}>
        We build AI agents that use your business records, respect approval rules, and carry work across the systems you already use.
      </Banner>
      <section className="wrap block-space">
        <div className="split">
          <div>
            <p className="eyebrow">Our mission</p>
            <h2>Keep people <em>in control.</em></h2>
          </div>
          <div>
            <p className="body-copy mt-0!">
              An engineer needs to know which assemblies a part change affects. A security reviewer needs to see the evidence behind a finding. An AI team needs to know whether a new agent version is safe to release.
            </p>
            <p className="body-copy">
              We build the tools that bring those answers back to the people responsible for each decision. Our work on Captify connects AI agents to versioned records, review steps, and the cost of each run.
            </p>
            <Link href="/work" className="text-link">See our work <ArrowUpRight aria-hidden /></Link>
          </div>
        </div>
      </section>
      <section className="studio-panel">
        <div className="wrap block-space split items-center!">
          <Image src="/pitamber.png" alt="Pitamber Tiwari" width={600} height={600}
            sizes="(max-width: 800px) 87vw, 38vw" className="aspect-square rounded-3xl object-cover w-full max-w-lg" />
          <div>
            <p className="eyebrow">Founder & CEO</p>
            <h2>Pitamber <em>Tiwari</em></h2>
            <p className="body-copy">
              Pitamber founded 3P Trades to bring AI engineering to companies of all sizes. He has more than 20 years of experience building enterprise systems.
            </p>
            <p className="body-copy">
              He leads our work on agent context, data governance, and the modernization of enterprise workflows.
            </p>
            <Link href="/careers" className="text-link">Join the team <ArrowUpRight aria-hidden /></Link>
          </div>
        </div>
      </section>
      <section className="wrap block-space split">
        <div>
          <p className="eyebrow">Engineering principles</p>
          <h2>How we <em>work.</em></h2>
        </div>
        <div className="space-y-8">
          {principles.map(([title, copy]) => (
            <div key={title} className="border-t border-(--line) pt-6">
              <h3>{title}</h3>
              <p className="mt-3 leading-relaxed text-(--muted)">{copy}</p>
            </div>
          ))}
        </div>
      </section>
      <CallToAction />
    </>
  );
}
