import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProgramsSection from "@/components/ProgramsSection";
import GlobalReachSection from "@/components/GlobalReachSection";
import VisionSection from "@/components/VisionSection";
import PartnersSection from "@/components/PartnersSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Teen Research Association — Empowering Young Researchers Worldwide"
        description="Teen Research Association is a 501(c)(3) nonprofit empowering high school and middle school students with research mentorship, conferences, and publication opportunities."
        path="/"
      />
      <Navbar />
      <HeroSection />
      <ProgramsSection />
      <GlobalReachSection />
      <VisionSection />
      <PartnersSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
