"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "./site";
import type { ProductId } from "@/lib/services";
import type { Anchor, SceneControl, WorkflowStep } from "./atlas-scene";

const nodes = [
  { id: "agents", label: "Agents", x: .512, y: .395, depth: 1.25, radius: .68 },
  { id: "support", label: "Support", x: .246, y: .168, depth: -2.25, radius: .38 },
  { id: "tracker", label: "Tracker", x: .822, y: .335, depth: .38, radius: .38 },
  { id: "workbench", label: "Workbench", x: .717, y: .637, depth: -1.8, radius: .41 },
  { id: "timekeeping", label: "Timekeeping", x: .32, y: .659, depth: 1.36, radius: .36 },
  { id: "ontology", label: "Ontology", x: .175, y: .433, depth: .36, radius: .4 },
  { id: "agent-context", label: "Agent Context", x: .604, y: .128, depth: -1.73, radius: .37 },
] as const satisfies readonly (Anchor & { id: ProductId; label: string })[];

const steps: WorkflowStep[] = [
  { active: "support", text: "Support drafts ticket #42 for a missing CSV column.", links: [["support","agents"]] },
  { active: "agents", text: "Agents find the export rules and the task owner.", links: [["agent-context","agents"],["ontology","agents"]] },
  { active: "tracker", text: "After approval, Tracker proposes a fix for #42.", links: [["agents","tracker"]] },
  { active: "workbench", text: "Workbench flags a change that needs QA review.", links: [["tracker","workbench"]] },
  { active: "timekeeping", text: "Timekeeping asks how long the fix for #42 took.", links: [["workbench","timekeeping"]] },
];

export function Atlas() {
  const [step, setStep] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<SceneControl | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const surface = canvas.current!;
    const labels = Array.from(surface.parentElement!.querySelectorAll("a"));
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let mounted = true;
    function update() { setPlaying(motion.matches); }
    function fallback() {
      if (!mounted) return;
      scene.current?.dispose();
      scene.current = null;
      setReady(false);
    }
    motion.addEventListener("change", update);
    import("./atlas-scene").then(({ createScene }) => {
      if (!mounted) return;
      scene.current = createScene(surface, nodes, labels, steps, setStep, fallback);
      if (scene.current) {
        setReady(true);
        update();
      }
    }).catch(fallback);
    return () => {
      mounted = false;
      motion.removeEventListener("change", update);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => { scene.current?.play(playing); }, [playing, ready]);

  function jump(delta: number) {
    setPlaying(false);
    scene.current?.go((step + delta + steps.length) % steps.length);
  }

  return (
    <nav className="design-art atlas" data-ready={ready || undefined}
      data-playing={ready && playing || undefined} aria-label="Explore connected Captify projects">
      <Image className="atlas-poster" src="/designs/atlas-nodes.webp" alt="" width={1640} height={1367}
        loading="eager" fetchPriority="high" unoptimized />
      <canvas ref={canvas} aria-hidden />
      {nodes.map(({ id, label, x, y, radius }, i) => (
        <Link key={id} href={`/work#${id}`}
          style={{ "--x": Math.max(.17,x)*100+"%", "--y": (y+radius*.1+.052)*100+"%" } as CSSProperties}
          onPointerEnter={() => scene.current?.highlight(i)} onPointerLeave={() => scene.current?.highlight(-1)}
          onFocus={() => scene.current?.highlight(i)} onBlur={() => scene.current?.highlight(-1)}>
          {label}
        </Link>
      ))}
      {ready && <div className="atlas-controls">
        <span aria-live={playing ? "off" : "polite"}><b>0{step+1} / 0{steps.length}</b>{steps[step].text}</span>
        <button type="button" aria-label="Previous workflow step" onClick={() => jump(-1)}><ChevronLeft size={17} /></button>
        <button type="button" aria-label={playing ? "Pause agent animation" : "Play agent animation"}
          onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
        </button>
        <button type="button" aria-label="Next workflow step" onClick={() => jump(1)}><ChevronRight size={17} /></button>
      </div>}
    </nav>
  );
}
