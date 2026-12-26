import { HomeChat } from "@/components/home/HomeChat";
import { Process, SelectedWork, ServicesBento, StackMarquee } from "@/components/home/Sections";
import Statics from "@/components/Statics";
import Testimonials from "@/components/Testimonials";
import Collab from "@/components/Collab";
import type { HomeData } from "@/components/home/home-data";
import type { WorkItem } from "@/lib/assistant/types";
import { getPortfolios, getProducts } from "@/lib/queries";

export const revalidate = 3600;

interface SanityCard {
  name?: string;
  slug?: string;
  image?: string | null;
  category?: string | null;
  industry?: string | null;
}

const toItems = (rows: SanityCard[] | null | undefined, base: string): WorkItem[] =>
  (rows ?? [])
    .filter((r): r is SanityCard & { name: string; slug: string } => Boolean(r?.name && r?.slug))
    .map((r) => ({
      name: r.name,
      href: `${base}/${r.slug}`,
      image: r.image ?? null,
      category: r.category ?? null,
      industry: r.industry ?? null,
    }));

/** The chat still works if the CMS is down; the work cards just fall back to links. */
async function loadHomeData(): Promise<HomeData> {
  const [portfolios, products] = await Promise.allSettled([getPortfolios(), getProducts()]);
  return {
    caseStudies: toItems(portfolios.status === "fulfilled" ? portfolios.value : [], "/case-studies"),
    products: toItems(products.status === "fulfilled" ? products.value : [], "/products"),
  };
}

/**
 * Sets the intro length before first paint: the full reveal on a first visit,
 * a quick one for returning visitors. Runs right after the hero is parsed.
 */
const introScript = `(function(){var r=document.getElementById("intro-root"),m="full";try{if(localStorage.getItem("alterera:intro"))m="short";localStorage.setItem("alterera:intro","1")}catch(e){}r&&r.setAttribute("data-intro",m)})()`;

export default async function Home() {
  const data = await loadHomeData();

  return (
    <main id="main">
      <HomeChat data={data} />
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <StackMarquee />
      <ServicesBento />
      <SelectedWork items={data.caseStudies} />
      <Process />
      <Statics />
      <Testimonials />
      <Collab />
    </main>
  );
}
