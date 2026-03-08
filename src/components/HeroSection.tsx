import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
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
            <div className="absolute inset-0 bg-black/55" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Logo Badge */}
        <div className="mb-8 flex justify-center">
          <div className="w-44 h-44 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-sm flex flex-col items-center justify-center border border-white/20">
            <img src={logoIcon} alt="Logo" className="w-16 h-16 md:w-20 md:h-20 mb-2" />
            <p className="text-[10px] md:text-xs text-white/80 tracking-[0.15em] uppercase font-medium">Teen Research Association</p>
            <p className="text-[10px] md:text-xs text-white/60 mt-0.5 tracking-wider">SINCE 2023</p>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight">
          The Most Elite Community of
          <br />
          Teen Researchers
        </h1>

        {/* Description */}
        <p className="text-white/80 text-base md:text-lg max-w-3xl mx-auto mb-10 leading-relaxed">
          Teen Research Association is a 501(c)(3) nonprofit organization and a strong community of passionate teen
          researchers. By forming a strong group of teen researchers, Teen Research Association hopes to strengthen
          teen researchers' voice in the scientific community and open more opportunities for future generations of
          teenage researchers.
        </p>

        {/* CTA Buttons — simple text style like the original */}
        <div className="flex flex-wrap items-center justify-center gap-8">
          <a href="#programs" className="text-white font-medium text-base hover:text-white/80 transition-colors underline underline-offset-4 decoration-white/40">
            Learn More
          </a>
          <a href="#apply" className="text-white font-medium text-base hover:text-white/80 transition-colors flex items-center gap-2">
            Apply for Membership
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        <button onClick={prevSlide} className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={nextSlide} className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
