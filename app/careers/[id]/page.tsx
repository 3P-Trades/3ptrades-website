import type { Metadata } from "next";
import Link from "@/components/designs/site";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { Openings } from "@/components/openings";
import { jobs } from "@/lib/jobs";

type Props = { params: Promise<{ id: string }> };

async function getJob(params: Props["params"]) {
  const { id } = await params;
  if (id === "react-nextjs-developer" || id === "fullstack-engineer") redirect("/careers#openings");
  const job = jobs.find(job => job.id === id);
  if (!job) notFound();
  return job;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = await getJob(params);
  return { title: `${job.title} | Careers`, description: job.description };
}

export function generateStaticParams() {
  return jobs.map(({ id }) => ({ id }));
}

export default async function JobDetailPage({ params }: Props) {
  const job = await getJob(params);
  const apply = { pathname: "/contact", query: { subject: `Application: ${job.title}` } };
  const sections = [
    { title: "What you’ll do", items: job.responsibilities },
    { title: "Requirements", items: job.requirements },
    { title: "Nice to have", items: job.niceToHave },
  ];

  return (
    <>
      <section className="role-intro dark">
        <div className="wrap">
          <Link href="/careers#openings" className="all-roles"><ArrowLeft size={17} aria-hidden />All positions</Link>
          <p className="eyebrow">{job.department}</p>
          <h1>{job.title}</h1>
          <div className="role-meta">
            <span><MapPin size={17} aria-hidden />{job.location}</span>
            <span><BriefcaseBusiness size={17} aria-hidden />{job.type}</span>
          </div>
          <Link href={apply} className="button primary">Apply now <ArrowUpRight aria-hidden size={19} /></Link>
        </div>
      </section>
      <div className="wrap block-space description">
        <aside>
          <h2>About the role</h2>
          <p className="body-copy">{job.description}</p>
          <p className="body-copy">Send a short introduction and a link to your résumé or portfolio.</p>
          <Link href={apply} className="text-link">Apply for this role <ArrowUpRight aria-hidden /></Link>
        </aside>
        <div>
          {sections.map(({ title, items }) => (
            <section key={title}>
              <h2>{title}</h2>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}
        </div>
      </div>
      <div className="studio-panel">
        <Openings exclude={job.id} />
      </div>
    </>
  );
}
