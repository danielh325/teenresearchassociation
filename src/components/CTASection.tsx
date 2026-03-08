import { Check } from "lucide-react";

const marqueeItems = [
  "New Opportunities",
  "Research Competitions",
  "Passion Project",
  "Research Experience",
  "Publishing",
  "Lab Experience",
];

const CTASection = () => {
  return (
    <section className="bg-[hsl(230,25%,8%)] overflow-hidden">
      {/* CTA Content */}
      <div className="py-16 sm:py-24 container mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
          Ready to{" "}
          <span className="text-primary">Start Your Research</span>{" "}
          Journey?
        </h2>
        <p className="text-white/50 text-base sm:text-lg mb-8 sm:mb-10 max-w-xl mx-auto">
          Join Teen Research Association and start your high school researching journey today.
        </p>
        <a
          href="#apply"
          className="inline-block px-8 sm:px-10 py-3 sm:py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm sm:text-base hover:bg-primary/90 transition-colors"
        >
          Join Us Now
        </a>
      </div>

      {/* Marquee with checkmarks */}
      <div className="py-4 sm:py-6 border-t border-white/[0.08]">
        <div className="marquee-container">
          <div className="marquee-content">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={index} className="inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-6 text-white/60 text-sm sm:text-base font-medium">
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
