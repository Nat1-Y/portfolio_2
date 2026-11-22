import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Evidence from "@/components/Evidence";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";

// Order is recruiter-first: who → what I shipped → where → stack → me → reach out.
export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navigation />

      <main id="main" className="relative min-h-screen overflow-hidden bg-background">
        <div className="container mx-auto px-4 pt-24 pb-12">
          <Hero />
        </div>

        <Evidence />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
    </>
  );
}
