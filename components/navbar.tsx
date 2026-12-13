"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Brand } from "@/components/brand";

const pages = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/work", "Work"],
  ["/about", "About"],
  ["/careers", "Careers"],
];

export function Navbar() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const links = pages.map(([href, title]) => {
    const active = pathname === href || pathname.startsWith(href + "/");
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        onClick={() => menu.current?.close()}
      >
        {title}
      </Link>
    );
  });

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand />
        <nav aria-label="Main" className="desktop-nav">{links}</nav>
        <Link href="/contact" className="button outline-button header-contact">
          Let’s talk <ArrowUpRight size={18} aria-hidden />
        </Link>
        <button className="menu-button" aria-label="Open navigation" aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}>
          <Menu aria-hidden />
        </button>
        <dialog ref={menu} className="mobile-menu" aria-label="Navigation">
          <div className="wrap">
            <div className="header-inner">
              <span className="eyebrow">Menu</span>
              <button className="menu-button" aria-label="Close navigation" onClick={() => menu.current?.close()}>
                <X aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile">
              {links}
              <Link href="/contact" onClick={() => menu.current?.close()}>Contact</Link>
            </nav>
          </div>
        </dialog>
      </div>
    </header>
  );
}
