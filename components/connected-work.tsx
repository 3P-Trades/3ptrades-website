"use client";

import Link from "@/components/designs/site";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, GitPullRequest, Headset, ListTodo, Timer, Waypoints } from "lucide-react";

const steps = [
  {
    id: "support", label: "Support", icon: Headset, title: "File the ticket",
    request: "The date column is missing from my CSV export.",
    response: "I drafted a bug report with the export steps and the expected columns. Review it before I file it in Tracker.",
    result: "Ticket filed after approval", detail: "SUPPORT-42",
  },
  {
    id: "tracker", label: "Tracker", icon: ListTodo, title: "Plan the fix",
    request: "What should we change for SUPPORT-42?",
    response: "The ticket and comments point to the export header. I’ve proposed restoring the date field and adding a test for the column order.",
    result: "Proposal ready for review", detail: "SUPPORT-42",
  },
  {
    id: "workbench", label: "Workbench", icon: GitPullRequest, title: "Check the release",
    request: "Can we merge the fix for SUPPORT-42?",
    response: "The export test passed, but the developer pushed a change after QA signed off. The latest revision still needs review.",
    result: "Waiting for QA", detail: "PR #184",
  },
  {
    id: "timekeeping", label: "Timekeeping", icon: Timer, title: "Account for time",
    request: "Help me fill out this week’s timesheet.",
    response: "Your Tracker activity includes SUPPORT-42 on Tuesday. Which contract and task should I use, and how many hours did you spend on it?",
    result: "Employee input required", detail: "Tuesday",
  },
];

export function ConnectedWork() {
  const [index, setIndex] = useState(0);
  const step = steps[index];

  return (
    <section className="workflow" id="workflow" aria-labelledby="flow-heading">
      <div className="wrap block-space">
        <p className="eyebrow">Connected operations</p>
        <h2 id="flow-heading">From ticket to <em>timesheet.</em></h2>
        <p className="body-copy">
          Follow one export issue through four Captify tools. Each agent uses the context it needs, and people approve changes along the way.
        </p>
        <div className="flow-grid">
          <ol className="flow-map">
            {steps.map(({ id, label, icon: Icon, title }, i) => (
              <li key={id}>
                <button type="button" aria-pressed={i === index} aria-controls="flow-example" onClick={() => setIndex(i)}>
                  <span className="flow-node"><Icon size={22} aria-hidden /></span>
                  <span>{label}<small>{title}</small></span>
                  <ArrowRight aria-hidden size={17} />
                </button>
              </li>
            ))}
          </ol>
          <div id="flow-example" className="flow-example" aria-live="polite" aria-atomic="true">
            <div className="flow-bar"><span>Example conversation</span><span>0{index + 1} / 04</span></div>
            <div className="exchange" key={step.id}>
              <p>{step.request}</p>
              <div>
                <step.icon aria-hidden size={20} />
                <div><strong>{step.label} agent</strong><p>{step.response}</p></div>
              </div>
              <div className="flow-outcome"><span>{step.detail}</span>{step.result}</div>
            </div>
            <div className="flow-foot">
              <Link href={`/work#${step.id}`}>Explore {step.label} <ArrowUpRight size={16} aria-hidden /></Link>
              <button type="button" onClick={() => setIndex((index + 1) % steps.length)}>
                {index === steps.length - 1 ? "Start over" : "Next step"} <ArrowRight aria-hidden size={16} />
              </button>
            </div>
          </div>
        </div>
        <Link href="/work#ontology" className="semantic-link">
          <Waypoints aria-hidden />
          <span><strong>Ontology & knowledge graphs</strong> See how agents follow shared definitions and relationships across applications.</span>
          <ArrowUpRight aria-hidden />
        </Link>
      </div>
    </section>
  );
}
