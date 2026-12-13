"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, type ReactNode, type ComponentProps } from "react";
import { designById, type Design } from "./catalog";

const DesignContext = createContext<Design | undefined>(undefined);

export function useDesign() {
  return useContext(DesignContext);
}

export function SiteShell({ children, header, footer }: { children: ReactNode; header: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/designs") return <main id="main">{children}</main>;
  const id = pathname.startsWith("/designs/") ? pathname.split("/")[2] : "atlas";
  const design = designById(id)?.id;
  return (
    <DesignContext.Provider value={design}>
      <div data-design={design} data-mixed={id === "atlas" ? "orange" : id === "atlas-mint" ? "mint" : undefined}>
        {id === "atlas" && (
          <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>
            <defs>
              <filter id="atlas-orange" colorInterpolationFilters="sRGB">
                {/* Map the illustration's teal highlights to orange while preserving black and white. */}
                <feColorMatrix values="-.1 1.02 .08 0 0   .76 .18 .06 0 0   .95 -.07 .12 0 0   0 0 0 1 0" />
              </filter>
            </defs>
          </svg>
        )}
        {header}
        <main id="main">{children}</main>
        {footer}
      </div>
    </DesignContext.Provider>
  );
}

// Keep deep links, query strings and fragment navigation inside the selected preview.
export function useSitePath() {
  const current = usePathname();
  const prefix = current.match(/^\/designs\/[^/]+/)?.[0] ?? "";
  return { prefix, pathname: current.slice(prefix.length) || "/" };
}

export default function SiteLink({ href, ...props }: ComponentProps<typeof Link>) {
  const { prefix } = useSitePath();
  if (!prefix) return <Link href={href} {...props} />;
  const route = (path: string) => prefix + path.replace(/^\/(?=#|$)/, "");
  const target = typeof href === "string" ? route(href) : { ...href, pathname: route(href.pathname ?? "/") };
  return <Link href={target} prefetch={false} {...props} />;
}
