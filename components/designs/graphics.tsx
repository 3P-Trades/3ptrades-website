"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { Atlas } from "./atlas";
import type { Design } from "./catalog";
import { useDesign } from "./site";

const dimensions = {
  relay: [1254, 1254],
  folio: [1254, 1254],
  blueprint: [2172, 724],
  signal: [1881, 836],
  prism: [2061, 763],
};

function Illustration({ design }: { design: Design }) {
  if (design === "atlas") return <Atlas />;
  const [width, height] = dimensions[design];
  return (
    <div className="design-art">
      <Image src={`/designs/${design}.webp`} alt="" width={width} height={height}
        loading="eager" fetchPriority="high" unoptimized />
    </div>
  );
}

// Each service family uses its own line drawing, inheriting the preview palette.
function Diagram({ kind }: { kind: "graph" | "scan" | "wave" | "layers" }) {
  const dots = [[40, 65], [203, 94], [95, 147], [177, 31], [149, 126], [65, 104], [87, 35]];
  return (
    <svg className="family-art" viewBox="0 0 240 176" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
      {kind === "graph" && <>
        {dots.map(([x, y], i) => (
          <g key={x}>
            <path d={`M${x} ${y} L120 85 L${dots[(i + 1) % dots.length].join(" ")} Z`} opacity=".38" />
            <circle cx={x} cy={y} r={i % 2 ? 15 : 8} fill="var(--panel)" />
            <circle cx={x} cy={y} r={3} fill="currentColor" />
          </g>
        ))}
        {[34, 25, 17, 10].map(r => <circle key={r} cx="120" cy="85" r={r} fill="var(--panel)" />)}
        <circle cx="120" cy="85" r="5" fill="currentColor" />
      </>}
      {kind === "scan" && <>
        {[15, 0, -15].map((x) => (
          <g key={x} transform={`translate(${x} ${-x * .52}) skewY(-10)`}>
            <rect x="76" y="43" width="102" height="127" rx="6" fill="var(--panel)" />
            <path d="M91 64h50M91 76h73M91 87h20M91 130l23-25 20 9 29-21M91 142h73M91 152h52" />
          </g>
        ))}
        <path d="M33 103H201" strokeWidth="3" /><circle cx="201" cy="103" r="4" fill="currentColor" />
        <path d="M33 72V47h25M178 18H203v25M33 131v25h18M186 147h17v-20" opacity=".5" />
      </>}
      {kind === "wave" && <>
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M20 ${55 + i * 5} C85 ${-40 + i * 17},143 ${227 - i * 14},220 ${66 + i * 5}`} opacity={.44 + i / 24} />
        ))}
        {[[48, 50], [121, 87], [194, 117]].map(([x,y]) => (
          <g key={x}><circle cx={x} cy={y} r="11" fill="var(--panel)" /><circle cx={x} cy={y} r="5" fill="currentColor" /></g>
        ))}
      </>}
      {kind === "layers" && <>
        <path d="M119 9v155M38 48v82M201 48v82" strokeDasharray="3 4" />
        {[70,35,0].map(y => (
          <g transform={`translate(0 ${y})`} key={y}>
            <path d="M120 13 202 49 120 85 38 49Z" fill="var(--panel)" fillOpacity=".8" />
            <path d="M38 49V56L120 92 202 56V49M120 85V92M120 30 163 49 120 68 77 49Z" />
            <path d="M120 40 141 49 120 58 99 49Z" fill="currentColor" />
          </g>
        ))}
      </>}
    </svg>
  );
}

const banners = {
  layers: "services",
  graph: "work",
  wave: "about",
  network: "careers",
} as const;
type Slot = { children: ReactNode } & (
  | { name: "banner"; image: keyof typeof banners }
  | { name: "hero" | "graph" | "scan" | "wave" | "layers" }
);

export function ArtworkSlot(props: Slot) {
  const { name, children } = props;
  const design = useDesign();
  if (!design) return children;
  if (design === "atlas" && props.name === "banner") {
    return (
      <div className="atlas-banner">
        <Image src={`/designs/atlas-${banners[props.image]}-banner.webp`} fill alt=""
          unoptimized loading="eager" fetchPriority="high" />
      </div>
    );
  }
  if (name === "hero" || name === "banner") return <Illustration design={design} />;
  return <Diagram kind={name} />;
}
