import { Breadcrumb } from "@/platform/components/shell";
import { ProductGrid } from "@/platform/components/product-grid";
import { OfirHomeHero } from "@/platform/components/ofir-home-hero";
import { products } from "@/platform/server/catalog";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export const metadata = {
  title: "Loja de velas artesanais",
  description:
    "Explore as velas Ofir. Confira produtos a pronta entrega e sob encomenda, fragrâncias e detalhes de cada criação.",
  alternates: { canonical: "/loja" },
};
export const dynamic = "force-dynamic";
export default async function Store() {
  const catalog = await products();
  const featuredProducts = catalog.items.filter(
    (product) => product.highlight && product.image,
  );
  return (
    <>
      {featuredProducts.length > 0 && <OfirHomeHero products={featuredProducts} />}
      <main className="mx-auto min-h-[60vh] w-[calc(100%-2rem)] max-w-[90rem] pb-[8vh] pt-[3vh] md:w-[80%]">
        <Breadcrumb items={[{ title: "Loja" }]} />
        {catalog.items.length > 0 ? (
          <section
            id="vitrine"
            className="scroll-mt-28"
            aria-labelledby="store-vitrine-title"
          >
            <div className="mb-5">
              <span className="block text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#777]">Descubra seu próximo favorito</span>
              <h2 id="store-vitrine-title" className="mt-1 text-[clamp(1.8rem,7vw,2.5rem)] tracking-[-0.04em]">A loja Ofir</h2>
            </div>
            <ProductGrid items={catalog.items} />
          </section>
        ) : (
          <section className="rounded-2xl bg-[#f3f3f3] px-[8%] py-[7vh] text-center">
            <h2 className="text-[clamp(1.8rem,5vw,2.5rem)]">{catalog.state === "unavailable" ? "Não conseguimos carregar a coleção." : "Estamos preparando a vitrine."}</h2>
            <p className="mx-auto mb-6 max-w-[32rem] text-[#555]">{catalog.state === "unavailable" ? "Tente novamente em alguns instantes ou fale com a gente para conhecer os produtos." : "Enquanto isso, nossa equipe pode ajudar você a encontrar sua próxima vela."}</p>
            <Link className="inline-flex items-center gap-3 rounded-lg bg-[#171717] px-5 py-3 text-sm text-white" href="/loja">Voltar à loja <ArrowUpRight size={16} /></Link>
          </section>
        )}
      </main>
    </>
  );
}
