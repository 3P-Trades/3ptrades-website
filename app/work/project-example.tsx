import { BookMarked, UsersRound, ChartColumn, ScanText, BookOpenText, CalendarCheck, Check, CircleDashed, FileCheck2, GitCompareArrows, ListChecks, Network, ReceiptText, Workflow, GitPullRequest, Headset, Waypoints, ListTodo } from "lucide-react";
import type { ProductId } from "@/lib/services";

const examples = {
  agents: {
    title: "Release evaluation",
    icon: ListChecks,
    content: (
      <table>
        <thead><tr><th>Test case</th><th>Live</th><th>Draft</th></tr></thead>
        <tbody>
          <tr><th>Find the source</th><td>Pass</td><td>Pass</td></tr>
          <tr><th>Cite the record</th><td className="highlight">Fail</td><td>Pass</td></tr>
          <tr><th>Ask for approval</th><td>Pass</td><td className="highlight">Fail</td></tr>
        </tbody>
      </table>
    ),
    note: "One regression to review before publishing",
  },
  "agent-context": {
    title: "Context test",
    icon: BookOpenText,
    content: (
      <dl>
        <div><dt>Context version</dt><dd>3</dd></div>
        <div><dt>Open record</dt><dd>Finding 18</dd></div>
        <div><dt>Reference</dt><dd>Plan 42</dd></div>
        <div><dt>Expected answer</dt><dd className="highlight">Cite plan 42</dd></div>
      </dl>
    ),
    note: "The answer should cite the plan linked to this finding.",
  },
  "agent-control-plane": {
    title: "Monthly spend by agent",
    icon: ReceiptText,
    content: (
      <div className="usage">
        {([["Document review", 320], ["Change analysis", 210], ["Intake", 90]] as const).map(([name, cost]) => (
          <div key={name}>
            <span>{name}</span>
            <meter min="0" max="400" value={cost} aria-label={`${name} cost in dollars`} />
            <span>${cost}</span>
          </div>
        ))}
      </div>
    ),
    note: "$620 spent against a $1,000 team budget",
  },
  spaces: {
    title: "Answer with sources",
    icon: BookMarked,
    content: (
      <div className="source-answer">
        <p>Standard orders qualify within 30 days <sup>[1]</sup>. Custom orders are excluded <sup>[2]</sup>.</p>
        <ol>
          <li><span>[1]</span>Returns policy, page 2</li>
          <li><span>[2]</span>Exceptions, appendix A</li>
        </ol>
      </div>
    ),
    note: "Spaces retrieves the policy and its exception together.",
  },
  documents: {
    title: "Invoice OCR",
    icon: ScanText,
    content: (
      <dl>
        <div><dt>Source</dt><dd>Scanned PDF</dd></div>
        <div><dt>Invoice</dt><dd>INV-082</dd></div>
        <div><dt>Line items</dt><dd>3</dd></div>
        <div><dt>Total</dt><dd className="highlight">$1,420.00</dd></div>
      </dl>
    ),
    note: "The reviewer can verify the total on page 1.",
  },
  "image-context": {
    title: "Returns by month",
    icon: ChartColumn,
    content: (
      <div className="figure-data">
        {([["Jan", 12], ["Feb", 34], ["Mar", 16]] as const).map(([month, count]) => (
          <div key={month}>
            <strong>{count}</strong>
            <span style={{ height: count * 3 }} />
            {month}
          </div>
        ))}
      </div>
    ),
    note: "Figure 3 in the quarterly report shows that returns peaked in February.",
  },
  collaborations: {
    title: "Shared review",
    icon: UsersRound,
    content: (
      <ol>
        <li><Check aria-hidden />Deadline corrected<span>Editor</span></li>
        <li><Check aria-hidden />Comment added<span>Reviewer</span></li>
        <li><Check aria-hidden />Summary drafted<span>Agent</span></li>
      </ol>
    ),
    note: "The original wording is preserved in the previous version.",
  },
  "schema-designer": {
    title: "Work request schema",
    icon: Network,
    content: (
      <dl>
        <div><dt>Requester</dt><dd>Person</dd></div>
        <div><dt>Project</dt><dd>Linked record</dd></div>
        <div><dt>Review status</dt><dd>Workflow</dd></div>
        <div><dt>Return reason</dt><dd>Text</dd></div>
      </dl>
    ),
    note: "A return requires a reason",
  },
  foundry: {
    title: "Decision history",
    icon: Workflow,
    content: (
      <ol>
        <li><Check aria-hidden />Action version enabled<span>Steward</span></li>
        <li><Check aria-hidden />Decision submitted<span>Reviewer</span></li>
        <li><CircleDashed aria-hidden />Outcome pending<span>Application</span></li>
      </ol>
    ),
    note: "Waiting for the application to confirm the change",
  },
  "bom-manager": {
    title: "Assembly comparison",
    icon: GitCompareArrows,
    content: (
      <table>
        <thead><tr><th>Component</th><th>Rev A</th><th>Rev B</th></tr></thead>
        <tbody>
          <tr><th>Housing</th><td>1</td><td>1</td></tr>
          <tr><th>Mounting clip</th><td>2</td><td className="highlight">4</td></tr>
          <tr><th>Spacer</th><td>—</td><td className="highlight">1</td></tr>
        </tbody>
      </table>
    ),
    note: "One quantity change and one addition",
  },
  cyber: {
    title: "Assessment record",
    icon: FileCheck2,
    content: (
      <dl>
        <div><dt>Procedure</dt><dd>Access review</dd></div>
        <div><dt>Owner</dt><dd>Security team</dd></div>
        <div><dt>Evidence</dt><dd>Review log</dd></div>
        <div><dt>Status</dt><dd className="highlight">In review</dd></div>
      </dl>
    ),
    note: "Reviewer can open the cited observation",
  },
  ontology: {
    title: "Knowledge graph",
    icon: Waypoints,
    content: (
      <div className="graph-path">
        <div><Network aria-hidden />Tracker item</div>
        <span>maps to</span>
        <div><Workflow aria-hidden />Work item</div>
        <span>assigned to</span>
        <div><Waypoints aria-hidden />Person</div>
      </div>
    ),
    note: "The published graph connects the field to its shared meaning.",
  },
  support: {
    title: "Support request",
    icon: Headset,
    content: (
      <dl>
        <div><dt>Issue</dt><dd>Missing CSV column</dd></div>
        <div><dt>Type</dt><dd>Bug</dd></div>
        <div><dt>Queue</dt><dd>Support</dd></div>
        <div><dt>Tracker key</dt><dd className="highlight">SUPPORT-42</dd></div>
      </dl>
    ),
    note: "One ticket shared by Support and Tracker",
  },
  tracker: {
    title: "Proposed solution",
    icon: ListTodo,
    content: (
      <dl>
        <div><dt>Item</dt><dd>SUPPORT-42</dd></div>
        <div><dt>Proposal</dt><dd>Restore the date field</dd></div>
        <div><dt>Test</dt><dd>Check export headers</dd></div>
        <div><dt>Decision</dt><dd className="highlight">Awaiting review</dd></div>
      </dl>
    ),
    note: "The team decides whether to accept the proposal.",
  },
  workbench: {
    title: "Release readiness",
    icon: GitPullRequest,
    content: (
      <ol>
        <li><Check aria-hidden />SUPPORT-42<span>Fix proposed</span></li>
        <li><Check aria-hidden />Export test<span>Passed</span></li>
        <li><CircleDashed aria-hidden />Latest revision<span>Needs QA</span></li>
      </ol>
    ),
    note: "The previous sign-off covers an older revision.",
  },
  timekeeping: {
    title: "Weekly timesheet",
    icon: CalendarCheck,
    content: (
      <table>
        <thead><tr><th>Contract</th><th>Task</th><th>Hours</th></tr></thead>
        <tbody>
          <tr><th>CT-104</th><td>Analysis</td><td>24</td></tr>
          <tr><th>CT-208</th><td>Testing</td><td>16</td></tr>
        </tbody>
        <tfoot><tr><th colSpan={2}>Approved hours</th><td className="highlight">40</td></tr></tfoot>
      </table>
    ),
    note: "Certified and approved for the weekly QuickBooks export",
  },
};

export function ProjectExample({ id }: { id: ProductId }) {
  const { title, icon: Icon, content, note } = examples[id];
  return (
    <figure className="example">
      <figcaption><Icon aria-hidden />{title}<span>Example</span></figcaption>
      {content}
      <p>{note}</p>
    </figure>
  );
}
