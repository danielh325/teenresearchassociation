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
      <div className="py-24 container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to{" "}
          <span className="italic text-primary">Start Your{"\n"}Research</span>{" "}
          Journey?
        </h2>
        <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto">
          Join Teen Research Association and start your high school researching journey today.
        </p>
        <a
          href="#apply"
          className="inline-block px-10 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-colors"
        >
          Join Us Now
        </a>
      </div>

      {/* Marquee with checkmarks */}
      <div className="py-6 border-t border-white/[0.08]">
        <div className="marquee-container">
          <div className="marquee-content">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={index} className="inline-flex items-center gap-2.5 px-6 text-white/60 text-base font-medium">
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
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