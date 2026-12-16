import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ContourDivider } from "@/components/motion/ContourDivider";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <ContourDivider className="-mt-10 text-brand-light/60 sm:-mt-12" />
        <Services />
        <About />
        <Process />
        <ContourDivider className="text-brand-light/50" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
