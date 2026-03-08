import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import logoVertical from "@/assets/logo-vertical.png";

const heroImages = [
  // EUCYS-style conference with flags on stage
  "https://images.unsplash.com/photo-1587825140708-dfaf18c4e236?w=1920&q=80",
  // Grand awards ceremony with stage lights
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&q=80",
  // Researcher in lab with protective equipment
  "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1920&q=80",
  // Young scientist doing research in lab
  "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1920&q=80",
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
            <div className="absolute inset-0 bg-black/65" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Logo Badge */}
        <div className="mb-8 flex justify-center">
          <img src={logoVertical} alt="Teen Research Association" className="w-56 md:w-64" />
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-6 max-w-4xl mx-auto leading-tight drop-shadow-lg">
          The Most Elite Community of
          <br />
          Teen Researchers
        </h1>

        {/* Description */}
        <p className="text-white/85 text-base md:text-lg max-w-3xl mx-auto mb-10 leading-relaxed font-medium drop-shadow-sm">
          Teen Research Association is a 501(c)(3) nonprofit organization and a strong community of passionate teen
          researchers. By forming a strong group of teen researchers, Teen Research Association hopes to strengthen
          teen researchers' voice in the scientific community and open more opportunities for future generations of
          teenage researchers.
        </p>

        {/* CTA Buttons — simple text style like the original */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          <a href="#programs" className="px-8 py-3 rounded-full border border-white/40 text-white font-medium text-base hover:bg-white/10 transition-colors">
            Learn More
          </a>
          <a href="#apply" className="px-8 py-3 rounded-full bg-white/10 backdrop-blur-sm text-white font-medium text-base hover:bg-white/20 transition-colors flex items-center gap-2">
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
