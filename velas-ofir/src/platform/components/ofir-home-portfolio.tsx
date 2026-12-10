"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/platform/site";

const highlights = [
  {
    eyebrow: "FRAGRÂNCIAS PARA FICAR",
    title: "Os pequenos hábitos da casa.",
    action: "Conheça as velas",
    href: "/loja",
    tone: "bg-[#e8e5df]",
  },
  {
    eyebrow: "FEITO PARA ENCANTAR",
    title: "Um presente. Muitas sensações.",
    action: "Encomende pelo WhatsApp",
    href: `${site.whatsapp}?text=${encodeURIComponent("Olá! Quero conhecer as opções de presentes da Ofir.")}`,
    tone: "bg-[#e8e5df]",
  },
];

export function OfirHomePortfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [announcedPhrase, setAnnouncedPhrase] = useState<number | null>(null);
  const [sequenceComplete, setSequenceComplete] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.unobserve(section);
      },
      { threshold: 0.1 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    setAnnouncedPhrase(0);
    const announcementTimer = window.setTimeout(() => setAnnouncedPhrase(1), 3200);
    const completionTimer = window.setTimeout(() => {
      setSequenceComplete(true);
      setAnnouncedPhrase(0);
    }, 3900);
    return () => {
      window.clearTimeout(announcementTimer);
      window.clearTimeout(completionTimer);
    };
  }, [visible]);

  return (
    <section
      ref={sectionRef}
      aria-label="Escolhas que acolhem"
      className="bg-white px-[5.5%] pt-16 pb-6 text-[#171717] md:pt-24 md:pb-8"
    >
      <div className="mx-auto max-w-[100rem]">
        <header
          className={`mb-8 flex items-end justify-between gap-6 transition-[opacity,transform] duration-1000 [transition-timing-function:cubic-bezier(.22,.8,.3,1)] motion-reduce:transition-none motion-reduce:translate-y-0 md:mb-10 ${visible ? "translate-y-0 opacity-100" : "translate-y-[14px] opacity-0"}`}
        >
          <div>
            <span className="mb-3 block font-[var(--body-sans)] text-[0.6rem] font-medium uppercase tracking-[0.18em] text-[#777]">
              Escolhas que acolhem
            </span>
            <h2 className="ofir-section-title m-0 font-[var(--body-sans)] text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.045em]">
              Sua casa, com mais presença.
            </h2>
          </div>
          <a
            href="/loja"
            className="group mb-1 hidden shrink-0 items-center gap-2 border-b border-[#171717]/25 pb-1 font-[var(--body-sans)] text-xs text-[#171717] no-underline transition-colors duration-300 hover:border-[#171717] sm:inline-flex"
          >
            Explore a loja
            <span className="transition-transform duration-300 [transition-timing-function:cubic-bezier(.22,.8,.3,1)] motion-reduce:transition-none group-hover:-translate-y-1.5 group-hover:translate-x-0.5" aria-hidden="true">↗</span>
          </a>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {highlights.map((item, index) => (
            <article
              key={item.eyebrow}
              className={`group relative flex min-h-[14rem] flex-col items-start justify-between overflow-hidden rounded-[1.125rem] p-6 shadow-[0_0_0_rgba(23,23,23,0)] transition-[opacity,translate,box-shadow] duration-[750ms] [transition-timing-function:cubic-bezier(.22,.8,.3,1)] motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1.5 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_14px_38px_rgba(23,23,23,0.09)] focus-within:-translate-y-1.5 focus-within:shadow-[0_14px_38px_rgba(23,23,23,0.09)] sm:min-h-[16rem] sm:p-8 md:min-h-[19rem] md:p-10 ${item.tone} ${visible ? "translate-y-0 opacity-100" : "translate-y-[14px] opacity-0"}`}
              style={{ transitionDelay: `${visible ? 330 + index * 120 : (highlights.length - 1 - index) * 100}ms` }}
            >
              <div className="relative z-10 max-w-[38rem]">
                <span className="mb-4 block font-[var(--body-sans)] text-[0.58rem] font-medium uppercase tracking-[0.16em] text-[#555]">
                  {item.eyebrow}
                </span>
                <h3 className="m-0 max-w-[12ch] font-[var(--serif)] text-[clamp(1.55rem,3.2vw,2.8rem)] font-normal leading-[1.04] tracking-[-0.055em] text-[#171717]">
                  {item.title}
                </h3>
              </div>
              <a
                href={item.href}
                target={item.href.startsWith("https://") ? "_blank" : undefined}
                rel={item.href.startsWith("https://") ? "noreferrer" : undefined}
                className="group/link relative z-10 mt-8 inline-flex min-h-11 items-center gap-2 font-[var(--body-sans)] text-xs text-[#171717] no-underline"
              >
                <span className="border-b border-[#171717]/40 pb-1 transition-colors duration-300 motion-reduce:transition-none group-hover/link:border-[#171717]">
                  {item.action}
                </span>
                <span className="transition-transform duration-300 [transition-timing-function:cubic-bezier(.22,.8,.3,1)] motion-reduce:transition-none group-hover/link:translate-x-1" aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>

        <div
          className={`relative mb-0 mt-14 grid min-h-[5.5em] place-items-center text-center font-[var(--body-sans)] text-[clamp(1.5rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.05em] text-[#858585] transition-[opacity,transform] duration-1000 [transition-timing-function:cubic-bezier(.22,.8,.3,1)] motion-reduce:transition-none motion-reduce:translate-y-0 md:mt-20 ${visible ? "translate-y-0 opacity-100" : "translate-y-[14px] opacity-0"} ${sequenceComplete ? "is-complete" : ""}`}
          style={{ transitionDelay: visible ? "650ms" : "0ms" }}
        >
          <span aria-hidden="true" className={`ofir-home-phrase ofir-home-phrase--first ${visible ? "is-playing" : ""}`}>
            Mais do que perfumar um ambiente.
          </span>
          <span aria-hidden="true" className={`ofir-home-phrase ofir-home-phrase--last ${visible ? "is-playing" : ""}`}>
            É sobre como você se sente nele.
          </span>
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            {announcedPhrase === 0
              ? "Mais do que perfumar um ambiente."
              : announcedPhrase === 1
                ? "É sobre como você se sente nele."
                : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
