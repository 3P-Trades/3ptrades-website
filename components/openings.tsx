import Link from "@/components/designs/site";
import { ArrowUpRight } from "lucide-react";
import { jobs } from "@/lib/jobs";

export function Openings({ exclude }: { exclude?: string }) {
  const roles = jobs.filter(job => job.id !== exclude);
  return (
    <section className="wrap block-space" id="openings">
      <p className="eyebrow">{roles.length} open positions</p>
      <h2>{exclude ? <>Other <em>roles.</em></> : <>Find your <em>role.</em></>}</h2>
      <ul className="openings">
        {roles.map(job => (
          <li key={job.id}>
            <Link href={`/careers/${job.id}`}>
              <h3>{job.title}</h3>
              <span>{job.department}</span>
              <span>{job.location}</span>
              <span>{job.type}</span>
              <ArrowUpRight aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
