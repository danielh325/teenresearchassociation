import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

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
    <section className="py-24 bg-secondary/50 overflow-hidden">
      <div className="container mx-auto px-6 text-center mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
          Ready to Start Your Research Journey?
        </h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
          Join Teen Research Association and start your high school researching journey today.
        </p>
        <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8 h-12 text-lg font-medium">
          Join Us Now
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>

      {/* Marquee */}
      <div className="marquee-container py-8 border-y border-border/50">
        <div className="marquee-content">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={index} className="marquee-item">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
