import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Quote from "@/components/Quote";
import Services from "@/components/Services";
import Tech from "@/components/Tech";
import Testimonials from "@/components/Testimonials";
import Us from "@/components/Us";

export default function Home() {
  return (
    <>
      <Hero />
      <Tech />
      <Quote />
      <Services />
      <Process />
      <Testimonials />
      <Us />
      <Faq />
    </>
  );
}
