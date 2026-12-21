import { About } from "@/components/about";
import { ContactFab } from "@/components/contact-fab";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Loader } from "@/components/loader";
import { Nav } from "@/components/nav";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { Studio } from "@/components/studio";
import { Wall } from "@/components/wall";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Wall />
        <About />
        <Work />
        <Process />
        <Services />
        <Studio />
        <ContactSection />
      </main>
      <Footer />
      <ContactFab />
    </>
  );
}
