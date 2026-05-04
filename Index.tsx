import { useReveal, useParallax } from "@/hooks/useReveal";
import { Navigation } from "@/components/site/Navigation";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Products } from "@/components/site/Products";
import { Projects } from "@/components/site/Projects";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

const Index = () => {
  useReveal();
  useParallax();

  return (
    <div className="page-enter min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Products />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
