import { notFound } from "next/navigation";
import Home from "@/app/page";
import About from "@/app/about/page";
import Careers from "@/app/careers/page";
import Job from "@/app/careers/[id]/page";
import Contact from "@/app/contact/page";
import Services from "@/app/services/page";
import Work from "@/app/work/page";
import { designById } from "@/components/designs/catalog";
import { jobs } from "@/lib/jobs";
import "@/app/careers/careers.css";

type Props = {
  params: Promise<{ design: string; path?: string[] }>;
  searchParams: Promise<{ subject?: string | string[] }>;
};

const pages = { home: Home, about: About, services: Services, work: Work, careers: Careers };

export async function generateMetadata({ params }: Props) {
  const { design, path = [] } = await params;
  const label = design === "atlas-dark" ? "Atlas Dark" : design === "atlas-mint" ? "Atlas Mint" : designById(design)?.name ?? "Original";
  return { title: label + " · " + (path[0] ?? "home") };
}

export default async function Preview({ params, searchParams }: Props) {
  const { design, path = [] } = await params;
  if (!designById(design) && design !== "original") notFound();
  const key = path.join("/") || "home";
  if (key === "contact") return <Contact searchParams={searchParams} />;
  if (path.length === 2 && path[0] === "careers" && jobs.some(job => job.id === path[1])) {
    return <Job params={Promise.resolve({ id: path[1] })} />;
  }
  if (!Object.hasOwn(pages, key)) notFound();
  const Page = pages[key as keyof typeof pages];
  return <Page />;
}
