import Link from "@/components/designs/site";
import { ArtworkSlot } from "@/components/designs/graphics";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, BookOpenText, BrainCircuit, FileSpreadsheet, ListChecks, UserCheck } from "lucide-react";
import { Hero } from "@/components/hero";
import { ProductIcon } from "@/components/work-links";
import { ConnectedWork } from "@/components/connected-work";
import { CallToAction } from "@/components/studio";
import { serviceGroups } from "@/lib/services";
import "./home.css";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="services" className="block-space wrap capabilities" aria-labelledby="what-we-do">
        <div className="capability-heading">
          <div>
            <p className="eyebrow">Our services</p>
            <h2 id="what-we-do">What we build.</h2>
          </div>
          <Link href="/services" className="text-link">All services <ArrowRight aria-hidden /></Link>
        </div>
        <div className="capability-grid">
          {serviceGroups.map(({ heading, image, items }) => (
            <section className="capability" key={heading}>
              <div className="capability-illust">
                <ArtworkSlot name={image}>
                  <Image alt="" src={`/${image}.webp`} fill unoptimized />
                </ArtworkSlot>
                <h3>{heading}</h3>
              </div>
              <ul>
                {items.map(({ id, title, product }) => (
                  <li key={id}>
                    <Link href={`/services#${id}`}>
                      <ProductIcon id={id} />{title}<span>{product}</span><ArrowUpRight size={16} aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <ConnectedWork />
      <section id="modernization" className="wrap block-space split modernization">
        <div>
          <p className="eyebrow">Workflow modernization</p>
          <h2>Bring agents into <em>existing systems.</em></h2>
          <p className="body-copy">
            A purchase request starts in a spreadsheet. The policy lives in a document. Approval comes by email. We connect those steps so an agent can check the request against the right policy, flag exceptions, and send the evidence to a reviewer.
          </p>
          <Link className="text-link" href="/work#schema-designer">Explore Schema Designer <ArrowRight aria-hidden /></Link>
        </div>
        <figure className="process-map">
          <figcaption>Example workflow</figcaption>
          <div className="process-inputs">
            <span><FileSpreadsheet aria-hidden />Purchase request</span>
            <span><BookOpenText aria-hidden />Spending policy</span>
          </div>
          <ol>
            <li><BrainCircuit aria-hidden />Agent checks the request</li>
            <li><UserCheck aria-hidden />Manager reviews exceptions</li>
            <li><ListChecks aria-hidden />System records the decision</li>
          </ol>
        </figure>
      </section>
      <CallToAction />
    </>
  );
}
