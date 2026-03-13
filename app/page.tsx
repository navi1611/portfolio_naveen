import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProfessionalHistory } from "@/components/sections/ProfessionalHistory";
import { SelectedDeployments } from "@/components/sections/SelectedDeployments";
import { TechnicalEcosystem } from "@/components/sections/TechnicalEcosystem";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex min-h-screen flex-col items-stretch" role="main">
        <HeroSection />
        <section id="experience">
          <ProfessionalHistory />
        </section>
        <section id="projects">
          <SelectedDeployments />
        </section>
        <section id="skills">
          <TechnicalEcosystem />
        </section>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
