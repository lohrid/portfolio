import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { HowIWork } from "@/components/HowIWork";
import { Experience } from "@/components/Experience";
import { ResumeSection } from "@/components/ResumeSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <HowIWork />
        <Experience />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

