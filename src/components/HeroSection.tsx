import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import logoVertical from "@/assets/logo-vertical.png";
import hero1 from "@/assets/hero-1.png";
import hero2 from "@/assets/hero-2.png";
import hero3 from "@/assets/hero-3.png";
import hero4 from "@/assets/hero-4.png";

const heroImages = [hero1, hero2, hero3, hero4];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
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
              loading={index === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-black/65" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center pt-20 sm:pt-24">
        {/* Logo Badge */}
        <div className="mb-6 sm:mb-8 flex justify-center">
          <img src={logoVertical} alt="Teen Research Association" className="w-40 sm:w-48 md:w-56 lg:w-64" />
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 max-w-4xl mx-auto leading-tight">
          The Most Elite Community of
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>Teen Researchers
        </h1>

        {/* Description */}
        <p className="text-white/80 text-sm sm:text-base md:text-lg max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2">
          Teen Research Association is a 501(c)(3) nonprofit organization and a strong community of passionate teen
          researchers. By forming a strong group of teen researchers, Teen Research Association hopes to strengthen
          teen researchers' voice in the scientific community and open more opportunities for future generations of
          teenage researchers.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-6">
          <a href="#programs" className="w-full sm:w-auto px-8 py-3 rounded-full border border-white/40 text-white font-medium text-sm sm:text-base hover:bg-white/10 transition-colors text-center">
            Learn More
          </a>
          <a href="#apply" className="w-full sm:w-auto px-8 py-3 rounded-full bg-white/10 backdrop-blur-sm text-white font-medium text-sm sm:text-base hover:bg-white/20 transition-colors flex items-center justify-center gap-2">
            Apply for Membership
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        <button onClick={prevSlide} className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={nextSlide} className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
