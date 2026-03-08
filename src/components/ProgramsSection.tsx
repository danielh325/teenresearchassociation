import { ArrowRight } from "lucide-react";

const programs = [
  {
    title: "Research Opportunities",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80",
    href: "#",
    bullets: [
      "Apply to work with professors from all around the world",
      "Increase research experience and join our research conference",
      "Work towards your dream",
      "Work on-site or virtually",
      "Take advantage of our program!",
    ],
  },
  {
    title: "Teen Research Conference",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    href: "#",
    description:
      "We are working on partnering with numerous universities to hold annual research conferences. The showcased research projects would be live-streamed and uploaded on the university YouTube channel. Meet new people, create new teams, showcase your projects, share ideas, and have fun!",
  },
  {
    title: "Research Scholarships",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
    href: "#",
    bullets: [
      "100% Merit-based",
      "Special Awards (Internships, Services, etc)",
      "Judged by Successful Students & Experts",
      "Race, gender, nationality not taken into consideration",
      "Can apply for multiple scholarships",
    ],
    extra: {
      label: "Eligibility Requirements:",
      items: ["High School Students", "Middle School Students"],
    },
  },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="py-16 sm:py-24 glass-section-strong relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-transparent to-primary/[0.03] pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <p className="section-label">OUR PROGRAMS</p>
          <h2 className="section-title">Programs We Offer</h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Take advantage of our free & useful programs tailored for teenage researchers
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {programs.map((program, index) => (
            <a
              key={index}
              href={program.href}
              className="group block relative"
            >
              <div className="relative rounded-3xl overflow-hidden glass-card-strong">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-0" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 transition-all duration-500 group-hover:opacity-0 group-hover:translate-y-4">
                    <div className="flex items-end justify-between">
                      <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                        {program.title}
                      </h3>
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover overlay - hidden on touch devices, shown on hover */}
                <div className="absolute inset-0 flex flex-col justify-end translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out pointer-events-none group-hover:pointer-events-auto">
                  <div className="bg-white/75 backdrop-blur-2xl border-t border-white/60 p-5 sm:p-6 pt-7 sm:pt-8 rounded-t-3xl max-h-[75%] overflow-y-auto">
                    <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 sm:mb-4 uppercase tracking-wide">
                      {program.title}
                    </h3>

                    {program.bullets && (
                      <ul className="space-y-2 sm:space-y-2.5 mb-4 sm:mb-5">
                        {program.bullets.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-foreground/80 text-xs sm:text-sm leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}

                    {program.description && (
                      <p className="text-foreground/70 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5">
                        {program.description}
                      </p>
                    )}

                    {program.extra && (
                      <div className="mb-4 sm:mb-5">
                        <p className="text-foreground font-semibold text-xs sm:text-sm mb-1.5">{program.extra.label}</p>
                        <ul className="space-y-1.5">
                          {program.extra.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-foreground/80 text-xs sm:text-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="inline-flex items-center gap-2 bg-foreground text-background px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
