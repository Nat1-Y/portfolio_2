import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Evidence from "@/components/Evidence";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";


export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-background">
      <CustomCursor />
      <Navigation />

      <div className="container mx-auto px-4 pt-24 pb-12">
        <Hero />
      </div>

      <About />
      <Evidence />
      <Skills />
      <Experience />
    </main>
  );
}
