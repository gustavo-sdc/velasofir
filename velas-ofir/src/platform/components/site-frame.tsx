"use client";
import { usePathname } from "next/navigation";
import { Footer } from "./shell";
import { OfirHeader } from "./ofir-header";
export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const admin = /^\/admin(?:\/|$)/.test(pathname);
  const ofirHome = pathname === "/";
  const workshopsLanding = pathname === "/workshops";
  return (
    <div
      className={
        admin
          ? "admin-frame"
          : ofirHome
            ? "storefront ofir-shell"
            : workshopsLanding
              ? "storefront workshops-shell"
              : "storefront"
      }
    >
      {!admin && <OfirHeader overlay={ofirHome || workshopsLanding} />}
      <main id="conteudo">{children}</main>
      {!admin && <Footer />}
    </div>
  );
}
