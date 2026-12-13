import Link from "@/components/designs/site";
import { Library, ScanText, Images, UsersRound, ArrowRight, BookOpenText, Boxes, BrainCircuit, Clock3, DatabaseZap, Network, ShieldCheck, SlidersHorizontal, GitPullRequest, Headset, Waypoints, ListTodo } from "lucide-react";
import { services, type ProductId } from "@/lib/services";

const icons = {
  agents: BrainCircuit,
  spaces: Library,
  documents: ScanText,
  "image-context": Images,
  collaborations: UsersRound,
  "agent-context": BookOpenText,
  "agent-control-plane": SlidersHorizontal,
  "schema-designer": Network,
  foundry: DatabaseZap,
  "bom-manager": Boxes,
  cyber: ShieldCheck,
  timekeeping: Clock3,
  ontology: Waypoints,
  support: Headset,
  tracker: ListTodo,
  workbench: GitPullRequest,
};

export function ProductIcon({ id }: { id: ProductId }) {
  const Icon = icons[id];
  return <Icon aria-hidden />;
}

export function WorkLinks() {
  return (
    <nav className="work-links wrap" aria-label="Captify projects" id="work">
      {services.map(({ id, product }) => (
        <a key={id} href={`#${id}`}><ProductIcon id={id} />{product}</a>
      ))}
      <Link href="/#workflow" className="text-link">Follow a ticket across four tools <ArrowRight aria-hidden /></Link>
    </nav>
  );
}
