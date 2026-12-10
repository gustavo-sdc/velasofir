"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/platform/site";

const whatsappLink = (message: string) =>
  `${site.whatsapp}?text=${encodeURIComponent(message)}`;

const pathways = [
  {
    eyebrow: "VIVA A EXPERIÊNCIA",
    title: "Workshops",
    description: "Um tempo para criar com as próprias mãos.",
    action: "Conheça os workshops",
    href: "/workshops",
    image: "/media/images/home-detalhe.jpg",
    alt: "Mãos criando uma vela artesanal durante um workshop",
    featured: true,
  },
  {
    eyebrow: "FEITO PARA CELEBRAR",
    title: "Encomendas",
    description: "Peças personalizadas para casamentos, chás e celebrações.",
    action: "Conte sua ideia",
    href: whatsappLink(
      "Olá! Quero conversar sobre uma encomenda da OFIR para uma ocasião especial.",
    ),
    image: "/media/images/ofir/flores.jpg",
    alt: "Vela artesanal com flores feitas à mão",
  },
  {
    eyebrow: "PEÇAS PARA SEUS RITUAIS",
    title: "Loja online",
    description: "Encontre sua próxima fragrância favorita.",
    action: "Explore a loja",
    href: "/loja",
    image: "/media/images/home-principal.jpg",
    alt: "Velas e fragrâncias OFIR em um ambiente iluminado",
  },
  {
    eyebrow: "PARCERIAS OFIR",
    title: "Revenda",
    description: "Leve a OFIR para a sua loja.",
    action: "Seja revendedor",
    href: whatsappLink(
      "Olá! Tenho interesse em revender os produtos da OFIR.",
    ),
    image: "/media/images/ofir/cereja-avela.jpg",
    alt: "Vela OFIR artesanal pronta para fazer parte de uma seleção de loja",
  },
];

function PathwayCard({
  item,
  visible,
  index,
}: {
  item: (typeof pathways)[number];
  visible: boolean;
  index: number;
}) {
  const isExternal = item.href.startsWith("https://");

  return (
    <Link
      href={item.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={`group relative isolate flex min-h-[20rem] overflow-hidden rounded-[1.125rem] bg-[#29251f] text-white no-underline outline-none transition-[opacity,transform] duration-[280ms] ease-out motion-reduce:translate-y-0 motion-reduce:transition-none motion-reduce:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white sm:min-h-[22rem] ${
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      } ${
        item.featured
          ? "min-h-[28rem] sm:min-h-[38rem] lg:row-span-2"
          : ""
      }`}
      style={{ transitionDelay: visible ? `${index * 100}ms` : "0ms" }}
    >
      <img
        src={item.image}
        alt={item.alt}
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-[1.035]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/10 to-black/5"
      />
      <div className="mt-auto w-full px-6 pb-6 pt-20 sm:px-8 sm:pb-8">
        <span className="mb-3 block font-[var(--body-sans)] text-[0.62rem] font-medium uppercase tracking-[0.17em] text-white/80">
          {item.eyebrow}
        </span>
        <h3 className="m-0 font-[var(--serif)] text-[clamp(1.8rem,3vw,3.25rem)] font-normal leading-[1.02] tracking-[-0.045em]">
          {item.title}
        </h3>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <p className="m-0 max-w-[25rem] font-[var(--body-sans)] text-sm leading-relaxed text-white/85">
            {item.description}
          </p>
          <span className="inline-flex min-h-11 shrink-0 items-center gap-3 border-b border-white/65 font-[var(--body-sans)] text-xs text-white transition-colors group-hover:border-white">
            {item.action}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export function OfirHomePathways() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.12 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="ofir-pathways-title"
      className="bg-white px-[5.5%] pt-6 pb-16 text-[#171717] md:pt-8 md:pb-24"
    >
      <div className="mx-auto max-w-[100rem]">
        <header className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-3 block font-[var(--body-sans)] text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#777]">
              Feita para fazer parte
            </span>
            <h2
              id="ofir-pathways-title"
              className="ofir-section-title m-0 max-w-[25ch] font-[var(--body-sans)] text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.05em]"
            >
              Encontre seu jeito de viver a OFIR.
            </h2>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-[1.2fr_1fr_1fr] lg:grid-rows-2">
          {pathways.map((item, index) => (
            <PathwayCard
              key={item.title}
              item={item}
              visible={visible}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
