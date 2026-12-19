import { OpeningLoader } from "@/components/layout/OpeningLoader";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <OpeningLoader />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <div className="relative z-10 bg-white">
          <About />
          <Projects />
          <Services />
          <Process />
          <EnquiryForm />
          <Footer />
        </div>
      </main>
      <FloatingWhatsApp />
    </div>
  );
}
