
import About from "@/components/About";
import Careers from "@/components/Careers";
import Collab from "@/components/Collab";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Industries from "@/components/Industries";
import { Nav } from "@/components/Navbar";
import {Projects} from "@/components/Projects";
import Services from "@/components/Services";
import Statics from "@/components/Statics";
import { Testimonials } from "@/components/Testimonials";
import Trending from "@/components/Trending";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Statics />
      <Services />
      <Projects />
      <Industries />
      <Testimonials />
      <Trending />
      <Careers />
      <Collab />
      <Footer />
    </>
  );
}
