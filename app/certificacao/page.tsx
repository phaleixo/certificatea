import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Criteria } from "@/components/Criteria";
import { Certification } from "@/components/Certification";
import { Process } from "@/components/Process";
import { Results } from "@/components/Results";
import { Footer } from "@/components/Footer";

export default function CertificationPage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="scroll-mt-32">
        <Hero />
        <Criteria />
        <Certification />
        <Process />
        <Results />
      </main>
      <Footer />
    </>
  );
}
