import Preloader from "@/components/Preloader";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Achievements from "@/components/sections/Achievements";
import SocialIntegrations from "@/components/sections/SocialIntegrations";
import Contact from "@/components/sections/Contact";
import EndingSection from "@/components/sections/EndingSection";
import AIAssistant from "@/components/AIAssistant";

export default function Home() {
  return (
    <>
      {/* Premium Preloader Loading Screen */}
      <Preloader />

      <div className="flex flex-col w-full relative z-10">
        {/* Hero section */}
        <Hero />

        {/* Executive summary & 3D About section */}
        <About />

        {/* 3D skill tag sphere visualization matrix */}
        <Skills />

        {/* Dynamic project showcase dashboards */}
        <Projects />

        {/* Internship milestones cards */}
        <Experience />

        {/* Credentials gallery blocks */}
        <Certifications />

        {/* Core statistics counters */}
        <Achievements />

        {/* GitHub streaks / languages and LinkedIn integrations */}
        <SocialIntegrations />

        {/* Transmit SMTP packet console forms */}
        <Contact />

        {/* Premium 3D Ending Gratitude Section */}
        <EndingSection />

        {/* ChatGPT Me Floating AI Assistant */}
        <AIAssistant />
      </div>
    </>
  );
}
