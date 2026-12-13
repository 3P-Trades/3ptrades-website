"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// These paths link the three main nodes in network.webp, in the artwork’s coordinates.
const paths = [
  "M1046 388 Q1210 109 1433 168",
  "M1433 168 C1650 192 1645 452 1451 590",
  "M1451 590 C1350 400 1190 425 1046 388",
  "M1046 388 C1270 485 1290 240 1433 168",
  "M1433 168 C1370 301 1516 365 1451 590",
  "M1451 590 C1362 766 1128 588 1046 388",
  "M1046 388 C1200 824 1794 704 1690 294",
  "M1690 294 C1658 164 1506 192 1433 168",
  "M1433 168 C1365 -85 781 304 1046 388",
];

export function NetworkMotion() {
  const drawing = useRef<SVGSVGElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const svg = drawing.current;
    if (!svg) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (playing && entry.isIntersecting) svg.unpauseAnimations();
      else svg.pauseAnimations();
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, [playing]);

  return (
    <>
      <svg aria-hidden="true" ref={drawing} className="network trails" viewBox="0 0 1860 846">
        <defs>
          <radialGradient id="pulse">
            <stop stopColor="#fff" />
            <stop offset=".2" stopColor="#8bf6ff" />
            <stop offset="1" stopColor="#007bff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {paths.map((path, i) => (
          <g key={path}>
            <path d={path} stroke="#7fd4ff" strokeWidth="1" opacity=".44" fill="none" />
            <g>
              <animateMotion dur={`${2.5 + i * .37}s`} begin={`-${i * 1.4}s`} path={path} repeatCount="indefinite" rotate="auto" />
              <ellipse rx="35" ry="17" fill="url(#pulse)" opacity=".7" />
              <circle r="3" fill="white" />
            </g>
          </g>
        ))}
      </svg>
      <button type="button" className="motion-control" aria-label={playing ? "Pause network animation" : "Play network animation"}
        onClick={() => setPlaying(!playing)}>
        Agent network
        <span>{playing ? <Pause size={13} aria-hidden /> : <Play size={13} aria-hidden />}</span>
      </button>
    </>
  );
}
