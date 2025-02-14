import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Tech from "@/components/Tech";
import Testimonials from "@/components/Testimonials";
import Us from "@/components/Us";

// import Image from "next/image";

export default function Home() {
  return (
    <>
   
      <Navbar />
      <Hero />
      <Tech />
      <Services />
      <Process />
      <Testimonials />
      <Us />
      <Faq />
      <Footer />
      
    </>
  );
}
