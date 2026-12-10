import Link from "next/link";
import Image from "next/image";
import logo from "@/assets/brand/ofir-logo-white-bg.png";
import { HeaderActions } from "./header-actions";

const links = [
  ["Início", "/"],
  ["Loja", "/loja"],
  ["Workshops", "/workshops"],
  ["Inspire-se", "/conteudos"],
  ["A Ofir", "/sobre"],
];

export function OfirHeader({ overlay = false }: { overlay?: boolean }) {
  return (
    <header
      className="ofir-shared-header z-50 w-full"
      style={{
        position: overlay ? "absolute" : "sticky",
        top: 0,
        borderBottom: overlay ? "0.0625rem solid transparent" : "0.0625rem solid var(--line)",
        background: overlay ? "transparent" : "rgb(255 255 255 / 94%)",
        backdropFilter: overlay ? "none" : "blur(1rem)",
      }}
    >
      <div className="relative mx-auto flex w-[89%] max-w-[100rem] flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4 sm:py-5">
        <Link
          href="/"
          aria-label="OFIR., página inicial"
          className="shrink-0 no-underline"
        >
          <Image
            src={logo}
            alt=""
            priority
            sizes="(max-width: 40rem) 5.5rem, 7rem"
            className="h-7 w-24 object-contain sm:h-8 sm:w-32"
          />
        </Link>

        <nav
          aria-label="Navegação principal"
          className="order-3 flex w-full items-center justify-center gap-3 whitespace-nowrap text-xs text-[#171717] sm:gap-5 sm:text-sm lg:absolute lg:left-1/2 lg:order-none lg:w-auto lg:-translate-x-1/2 lg:gap-8"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="border-b border-transparent py-1 transition-colors duration-300 hover:border-[#171717]/60"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto text-[#171717]">
          <HeaderActions />
        </div>
      </div>
    </header>
  );
}
