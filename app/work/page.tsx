import type { Metadata } from "next";
import Link from "@/components/designs/site";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { Banner, CallToAction } from "@/components/studio";
import { ProductIcon, WorkLinks } from "@/components/work-links";
import { serviceGroups } from "@/lib/services";
import { ProjectExample } from "./project-example";
import "./work.css";

export const metadata: Metadata = {
  title: "Our Work on Captify",
  description: "Explore Captify’s AI agents, RAG in Spaces, OCR and image context, Collaborations, governance, knowledge graphs, and connected workflows.",
};

export default function WorkPage() {
  return (
    <>
      <Banner label="Selected work" image="graph" heading={<>Inside <em>Captify.</em></>}>
        Explore how Captify agents use documents and knowledge graphs to answer questions, coordinate work, and track decisions across applications.
      </Banner>
      <WorkLinks />
      <div className="wrap">
        {serviceGroups.map(({ heading, items }) => (
          <section key={heading} className="project-group">
            <div className="project-heading">
              <h2>{heading}</h2>
              <a href="#work" className="text-link">All projects <ArrowUp size={17} aria-hidden /></a>
            </div>
            <div className="projects">
              {items.map(({ id, product, question, example, title }) => (
                <article id={id} key={id} className="project">
                  <p className="product-label"><ProductIcon id={id} />{product}</p>
                  <h3>{question}</h3>
                  <p className="body-copy">{example}</p>
                  <ProjectExample id={id} />
                  <Link className="text-link" href={`/services#${id}`}>{title} <ArrowUpRight aria-hidden /></Link>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <CallToAction />
    </>
  );
}
