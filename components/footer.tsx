import Link from "@/components/designs/site";
import { ArrowUp } from "lucide-react";
import { Brand } from "@/components/brand";
import { serviceGroups } from "@/lib/services";

export function Footer() {
  return (
    <footer className="site-footer dark">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>Enterprise AI & data engineering</p>
            <a href="mailto:info@3ptrades.com">info@3ptrades.com</a>
          </div>
          <nav aria-label="Company">
            <h2>Company</h2>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/work">Work</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          {serviceGroups.map(({ heading, items }) => (
            <nav key={heading} aria-label={heading}>
              <h2>{heading}</h2>
              {items.map(({ id, product }) => (
                <Link key={id} href={`/work#${id}`}>{product}</Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="footer-end">
          <small>© {new Date().getFullYear()} 3P Trades. All rights reserved.</small>
          <a href="#top">Back to top <ArrowUp size={16} aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}
