import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { CaseStudies } from "./components/CaseStudies";
import { Testimonials } from "./components/Testimonials";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { LeadMagnet } from "./components/LeadMagnet";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <CaseStudies />
        <Testimonials />
        <LeadMagnet />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}