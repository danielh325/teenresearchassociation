import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

const VisionSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label">OUR VISION</p>
          <h2 className="section-title">Grow With Us</h2>
          <p className="text-muted-foreground text-lg">
            Middle School & High School Research, Simplified.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-black/[0.04] shadow-lg shadow-black/[0.03]">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Gain More Research Experience
            </h3>
            <p className="text-muted-foreground mb-8">
              Research is one of the most popular extracurricular activities among the top applicants.
            </p>
            <div className="stat-number">0h+</div>
            <p className="text-muted-foreground mt-2">Research Experience</p>
          </div>

          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-black/[0.04] shadow-lg shadow-black/[0.03]">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Tailored Programs for Student Researchers
            </h3>
            <p className="text-muted-foreground mb-6">
              Our programs are made to specifically provide tailored strategies for student researchers.
            </p>
            
            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
              <p className="text-primary text-sm font-medium mb-2">Deadline Approaching!</p>
              <a href="#" className="group">
                <p className="text-foreground font-semibold group-hover:text-primary transition-colors">
                  Submissions Open!
                </p>
                <p className="text-muted-foreground text-sm">
                  Project submissions for Teen Research Conference are open!
                </p>
              </a>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-black/[0.04] shadow-lg shadow-black/[0.03]">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Increase Your Network
            </h3>
            <p className="text-muted-foreground mb-6">
              Learn from each other, join other organizations, start new organizations, or create your own research team!
            </p>
            
            <div className="bg-secondary rounded-2xl p-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  HK
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">Hanseo Kim</p>
                  <p className="text-muted-foreground text-sm">@hanseo</p>
                  <p className="text-foreground/70 text-sm mt-2">
                    DM me if you want to research together!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
