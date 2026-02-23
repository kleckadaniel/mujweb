import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import WhyMe from "@/components/sections/WhyMe";
import About from "@/components/sections/About";
import References from "@/components/sections/References";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyMe />
        <About />
        <References />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
