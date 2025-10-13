import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import CaseStudiesPreview from "@/components/CaseStudiesPreview";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <ServicesGrid />
      <CaseStudiesPreview />
      <Footer />
    </div>
  );
};

export default Index;