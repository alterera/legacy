import About from "@/components/About";
import Collab from "@/components/Collab";
import Hero from "@/components/Hero";
import Industries from "@/components/Industries";
import Services from "@/components/Services";
import Statics from "@/components/Statics";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Services />
      <Statics />
      <About />
      <Industries />
      <Testimonials />
      <Collab />
    </main>
  );
}
