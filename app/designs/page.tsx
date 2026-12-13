"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { directions } from "@/components/designs/catalog";
import "./gallery.css";

const pages = ["Home", "Services", "Work", "About", "Careers", "Contact"];

export default function Gallery() {
  const [page, setPage] = useState("Home");
  const path = page === "Home" ? "" : "/" + page.toLowerCase();
  return (
    <section className="review">
      <div className="review-content">
        <header>
          <b>3P Trades</b>
          <a href={`/designs/original${path}`} target="_blank" rel="noopener">Original <ArrowUpRight size={15} /></a>
          <a href={`/designs/atlas-mint${path}`} target="_blank" rel="noopener">Mint mix <ArrowUpRight size={15} /></a>
          <a href={`/designs/atlas-orange${path}`} target="_blank" rel="noopener">Orange mix <ArrowUpRight size={15} /></a>
          <a className="selected-preview" href={path || "/"} target="_blank" rel="noopener">Atlas · Dark <ArrowUpRight size={15} /></a>
        </header>
        <h1>Design directions</h1>
        <p>Pick a page to compare. Each preview opens in its own tab and keeps your chosen design as you browse.</p>
        <div className="review-pages" role="group" aria-label="Page to preview">
          {pages.map(item => (
            <button type="button" key={item} aria-pressed={page === item} onClick={() => setPage(item)}>{item}</button>
          ))}
        </div>
        {["Light", "Dark"].map(mode => (
          <section className="review-section" key={mode}>
            <h2>{mode} mode</h2>
            <div className="review-grid">
              {directions.filter(d => d.mode === mode).map(({ id, name, premise, accent }) => (
                <a href={`/designs/${id === "atlas" ? "atlas-dark" : id}${path}`} key={id}
                  aria-label={`${name} · ${mode} · ${page} (new tab)`} target="_blank" rel="noopener">
                  <div className="review-cover" style={{ backgroundColor: accent }}>
                    <Image alt="" width={960} height={540} unoptimized loading={mode === "Light" ? "eager" : "lazy"}
                      src={`/designs/${id}-${path.slice(1) || "preview"}.webp`} />
                  </div>
                  <div className="review-title"><span style={{ background: accent }} /><h3>{name}</h3><ArrowUpRight size={19} aria-hidden /></div>
                  <p>{premise}</p>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
