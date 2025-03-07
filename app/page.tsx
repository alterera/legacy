
import About from "@/components/About";
// import Careers from "@/components/Careers";
import Collab from "@/components/Collab";
import Hero from "@/components/Hero";
import Industries from "@/components/Industries";
import Services from "@/components/Services";
import Statics from "@/components/Statics";
import { Testimonials } from "@/components/Testimonials";
import Trending from "@/components/Trending";

export default function Home() {
  return (
    <>
      
      <Hero />
      <About />
      <Statics />
      <Services />
      <Industries />
      <Testimonials />
      <Trending />
      {/* <Careers /> */}
      <Collab />
    </>
  );
}
