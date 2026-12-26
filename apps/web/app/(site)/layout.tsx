import { SiteHeader } from "@/components/site/SiteHeader";
import Footer from "@/components/Footer";

/** Every page, the homepage included, shares the header and footer. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <Footer />
    </>
  );
}
