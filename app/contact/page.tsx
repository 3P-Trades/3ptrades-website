import type { Metadata } from "next";
import { randomInt } from "node:crypto";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to 3P Trades about building AI agents, managing context, or modernizing enterprise workflows.",
};

type Props = { searchParams: Promise<{ subject?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const params = await searchParams;
  const subject = typeof params.subject === "string" ? params.subject : "";
  const applying = subject.startsWith("Application: ") || subject === "General application";

  return (
    <section className="contact">
      <div className="wrap split">
        <div>
          <p className="eyebrow">{applying ? "Careers" : "Contact"}</p>
          <h1>{applying ? <>Join <em>the team.</em></> : <>Let’s <em>talk.</em></>}</h1>
          <p className="lede">
            {applying
              ? "Tell us about your experience and include a link to your résumé or portfolio. You can also email us your application."
              : "Which workflow would you like to improve? Tell us what tools you use, where people get stuck, and what you want an agent to help with."}
          </p>
          <a className="text-link" href={`mailto:info@3ptrades.com?subject=${encodeURIComponent(subject)}`}>
            info@3ptrades.com <ArrowUpRight aria-hidden />
          </a>
        </div>
        <ContactForm key={subject} subject={subject} applying={applying}
          challenge={[randomInt(1, 11), randomInt(1, 11)]}
          preview={process.env.NODE_ENV === "development" && !process.env.RESEND_API_KEY} />
      </div>
    </section>
  );
}
