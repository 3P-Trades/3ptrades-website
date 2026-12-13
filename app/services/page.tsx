import type { Metadata } from "next";
import Link from "@/components/designs/site";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Banner, CallToAction } from "@/components/studio";
import { ProductIcon } from "@/components/work-links";
import { serviceGroups, services } from "@/lib/services";
import "./services.css";

export const metadata: Metadata = {
  title: "Enterprise AI & Data Services",
  description: "AI agent engineering, context management, governance, knowledge graphs, full-context RAG, OCR, image context, document collaboration, accounting, and compliance.",
};

export default function ServicesPage() {
  return (
    <>
      <Banner image="layers" label="Services" heading={<>What we <em>build.</em></>}>
        We modernize workflows with AI agents that use your business data. You control what they can access, what they can spend, and when they need approval.
      </Banner>
      <div className="wrap block-space catalog">
        <nav aria-label="Jump to a service">
          {serviceGroups.map(({ heading, items }) => (
            <div key={heading}>
              <p>{heading}</p>
              {items.map(({ id, number, title }) => (
                <a key={id} href={`#${id}`}><span>{number}</span>{title}</a>
              ))}
            </div>
          ))}
        </nav>
        <div>
          {services.map(({ id, title, product, number, description, features }) => (
            <section key={id} id={id} className="service-detail">
              <div className="service-icon"><ProductIcon id={id} /><span>{number} / {services.length}</span></div>
              <h2>{title}</h2>
              <p className="body-copy">{description}</p>
              <ul>
                {features.map(feature => <li key={feature}><Check aria-hidden size={17} />{feature}</li>)}
              </ul>
              <div className="service-actions">
                <Link className="text-link" href={`/work#${id}`}>
                  See {product} <ArrowRight aria-hidden />
                </Link>
                <Link className="text-link" href={{ pathname: "/contact", query: { subject: title } }}>
                  Discuss a project <ArrowUpRight aria-hidden />
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>
      <CallToAction />
    </>
  );
}
