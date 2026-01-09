import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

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
            <div className="absolute inset-0 bg-black/60" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Logo Badge */}
        <div className="mb-8 flex justify-center">
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 backdrop-blur-sm flex items-center justify-center border border-primary/30">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-2">
                <svg viewBox="0 0 64 64" className="w-full h-full text-foreground">
                  <circle cx="32" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <path d="M16 50c0-8.8 7.2-16 16-16s16 7.2 16 16" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <path d="M20 16c-4-4-4-12 4-12M44 16c4-4 4-12-4-12" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </div>
              <p className="text-xs text-foreground/80 tracking-wider">TEEN RESEARCH ASSOCIATION</p>
              <p className="text-xs text-primary mt-1">SINCE 2023</p>
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 max-w-4xl mx-auto leading-tight">
          The Most Elite Community of
          <br />
          Teen Researchers
        </h1>

        {/* Description */}
        <p className="text-foreground/80 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
          Teen Research Association is a 501(c)(3) nonprofit organization and a strong community of passionate teen
          researchers. By forming a strong group of teen researchers, Teen Research Association hopes to strengthen
          teen researchers' voice in the scientific community and open more opportunities for future generations of
          teenage researchers.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button variant="outline" className="rounded-full px-8 py-6 text-foreground border-foreground/30 hover:bg-foreground/10">
            Learn More
          </Button>
          <Button className="bg-transparent hover:bg-transparent text-foreground rounded-full px-8 py-6 group">
            Apply for Membership
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        <button onClick={prevSlide} className="hero-nav-btn">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={nextSlide} className="hero-nav-btn">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
