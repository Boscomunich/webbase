import BuildWithUs from "@/components/features/building";
import ExploreSection from "@/components/features/explore";
import { FAQSection } from "@/components/features/faq";
import Footer from "@/components/features/footer";
import { HeroSection } from "@/components/features/hero";
import { Navbar } from "@/components/features/navbar";
import Partnership from "@/components/features/partnership";
import Portfolio from "@/components/features/portfolio";
import Process from "@/components/features/process";
import Team from "@/components/features/team";
import Testimonial from "@/components/features/testimonial";
import Why from "@/components/features/why";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ExploreSection />
      <Partnership />
      <Portfolio />
      <Testimonial />
      <Process />
      <Why />
      <BuildWithUs />
      <Team />
      <FAQSection />
      <Footer />
    </div>
  );
}
