import { ArtworkSlot } from "@/components/designs/graphics";
import Image from "next/image";
import { ArrowRight, CirclePlay } from "lucide-react";
import { NetworkMotion } from "@/components/network-motion";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="intro">
      <div className="wrap hero-content">
        <p className="eyebrow">Enterprise AI engineering</p>
        <h1 id="intro">AI agents that<br /><em>work together.</em></h1>
        <p className="lede">
          3P Trades connects your teams and tools with AI agents that share context, follow policy, and leave an audit trail.
        </p>
        <div className="actions">
          <a href="#services" className="button primary">
            Explore services <ArrowRight size={19} aria-hidden />
          </a>
          <a href="#workflow" className="button outline-button">
            <CirclePlay size={19} aria-hidden /> See how it works
          </a>
        </div>
      </div>
      <ArtworkSlot name="hero">
        <div className="hero-art">
          <div className="network">
            <Image alt="" src="/network.webp" width={1860} height={846} unoptimized loading="eager" fetchPriority="high" />
          </div>
          <NetworkMotion />
        </div>
      </ArtworkSlot>
    </section>
  );
}
