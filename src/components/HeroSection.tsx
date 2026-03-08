import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import logoIcon from "@/assets/logo-icon.png";

const heroImages = [
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80",
  "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1920&q=80",
  "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1920&q=80",
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={img}
              alt="Hero background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px]" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 shadow-lg shadow-black/[0.04] border border-white/70">
            <img src={logoIcon} alt="Teen Research Association" className="w-24 h-24 md:w-28 md:h-28 mx-auto mb-3" />
            <p className="text-xs text-foreground/70 tracking-[0.15em] uppercase font-medium">Teen Research Association</p>
            <p className="text-xs text-primary mt-1 font-medium">Since 2023</p>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 max-w-4xl mx-auto leading-tight">
          The Most Elite Community of
          <br />
          <span className="text-gradient">Teen Researchers</span>
        </h1>

        {/* Description */}
        <p className="text-foreground/60 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
          Teen Research Association is a 501(c)(3) nonprofit organization and a strong community of passionate teen
          researchers. By forming a strong group of teen researchers, Teen Research Association hopes to strengthen
          teen researchers' voice in the scientific community and open more opportunities for future generations of
          teenage researchers.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            variant="outline"
            className="rounded-full px-8 h-12 text-foreground border-foreground/15 bg-white/50 backdrop-blur-sm hover:bg-white/70 font-medium"
          >
            Learn More
          </Button>
          <Button className="rounded-full px-8 h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-medium shadow-lg shadow-primary/25 group">
            Apply for Membership
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        <button onClick={prevSlide} className="hero-nav-btn shadow-lg shadow-primary/20">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={nextSlide} className="hero-nav-btn shadow-lg shadow-primary/20">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
