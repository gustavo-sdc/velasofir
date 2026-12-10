import { OfirHomeHero } from "@/platform/components/ofir-home-hero";
import { OfirHomePortfolio } from "@/platform/components/ofir-home-portfolio";
import { OfirHomePathways } from "@/platform/components/ofir-home-pathways";
import { products } from "@/platform/server/catalog";

export const dynamic = "force-dynamic";
export const metadata = {
  title: { absolute: "OFIR. — Tesouros em formato de velas" },
  description:
    "Velas artesanais e fragrâncias criadas para transformar pequenos momentos em rituais especiais.",
};

export default async function Home() {
  const catalog = await products();
  const featuredProducts = catalog.items.filter(
    (product) => product.highlight && product.image,
  );
  return (
    <>
      {featuredProducts.length > 0 && <OfirHomeHero products={featuredProducts} />}
      <OfirHomePortfolio />
      <OfirHomePathways />
    </>
  );
}
