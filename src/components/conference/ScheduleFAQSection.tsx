import logoVertical from "@/assets/logo-vertical.png";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "Who is this for?",
    a: "The Teen Research Conference is open to all middle school and high school students interested in STEM research. Whether you're a beginner or an experienced researcher, there's something for everyone.",
  },
  {
    q: "Is the event completely free?",
    a: "Yes! The conference is completely free to attend, including all workshops, talks, and the project showcase. Food and refreshments are also provided.",
  },
  {
    q: "Do I need to be a student researcher?",
    a: "Not at all. While we encourage project submissions, you can attend the conference just to learn, network, and explore the workshops and talks without presenting a project.",
  },
  {
    q: "How do I submit my research project?",
    a: "You can submit your project through the Project Submission section on this page. Select your research category, fill in the required details, and upload your paper or poster.",
  },
  {
    q: "Will there be certificates or awards?",
    a: "Yes! All participants receive a certificate of attendance, and top projects in each category will receive awards and recognition at the closing ceremony.",
  },
];

const ScheduleFAQSection = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="schedule" className="py-16 sm:py-24 bg-foreground">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Schedule Hero */}
        <div className="grid md:grid-cols-2 gap-10 sm:gap-16 items-center mb-16 sm:mb-24">
          <div>
            <p className="text-white/40 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              Teen Research Conference 2024
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
              Schedule
            </h2>
            <p className="text-white/40 text-base sm:text-lg mt-4 sm:mt-6 max-w-md leading-relaxed">
              The official schedule for the 2024 Teen Research Conference
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-6 sm:mt-8">
              <a
                href={`${import.meta.env.BASE_URL}`}
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/15 text-white text-xs sm:text-sm font-medium hover:bg-white/5 transition-colors text-center"
              >
                Go back to main page
              </a>
              <a
                href="#submit"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-primary/15 text-primary text-xs sm:text-sm font-medium hover:bg-primary/25 transition-colors"
              >
                <span className="text-center">Want to showcase your organization? Apply here</span>
                <ArrowUpRight className="w-4 h-4 flex-shrink-0" />
              </a>
            </div>
          </div>

          <div className="hidden md:flex justify-center md:justify-end">
            <img
              src={logoVertical}
              alt="Teen Research Association"
              className="h-48 md:h-64 opacity-70"
              loading="lazy"
            />
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
              FAQ
            </span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white/80 leading-tight">
              We've got you <span className="text-white/40">covered</span>
            </h3>
          </div>

          <div className="space-y-1">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-white/8">
                <button
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="w-full flex items-center justify-between py-4 sm:py-5 text-left group"
                >
                  <span className="text-white/70 text-sm sm:text-base font-medium group-hover:text-white transition-colors pr-4">
                    {faq.q}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    {openIdx === i ? (
                      <Minus className="w-3.5 h-3.5 text-white/40" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-white/40" />
                    )}
                  </div>
                </button>
                {openIdx === i && (
                  <p className="text-white/40 text-xs sm:text-sm pb-4 sm:pb-5 leading-relaxed pr-12">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleFAQSection;
