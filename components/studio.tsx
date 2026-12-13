import Image from "next/image";
import Link from "@/components/designs/site";
import { ArtworkSlot } from "@/components/designs/graphics";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type BannerProps = {
  image: "graph" | "wave" | "layers" | "network";
  label: string;
  heading: ReactNode;
  children: ReactNode;
};

export function Banner({ image, label, heading, children }: BannerProps) {
  return (
    <section className={`banner banner-${image}`}>
      <ArtworkSlot name="banner" image={image}>
        <div className="banner-art">
          <Image src={`/${image}.webp`} fill unoptimized loading="eager" fetchPriority="high" alt="" />
        </div>
      </ArtworkSlot>
      <div className="wrap">
        <p className="eyebrow">{label}</p>
        <h1>{heading}</h1>
        <p className="lede">{children}</p>
      </div>
    </section>
  );
}

export function CallToAction({ hiring = false }: { hiring?: boolean }) {
  return (
    <section className="invitation">
      <div className="wrap">
        <h2>{hiring ? <>Don’t see <em>your role?</em></> : <>Which workflow <em>comes first?</em></>}</h2>
        <Link className="button primary" href={hiring ? "/contact?subject=General%20application" : "/contact"}>
          {hiring ? "Introduce yourself" : "Discuss a workflow"} <ArrowUpRight size={19} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
