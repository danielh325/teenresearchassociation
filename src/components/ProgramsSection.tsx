import { ArrowRight } from "lucide-react";

const programs = [
  {
    title: "Research\nOpportunities",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80",
    href: "#",
  },
  {
    title: "Research\nConference",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    href: "#",
  },
  {
    title: "Research\nScholarships",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
    href: "#",
  },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label">OUR PROGRAMS</p>
          <h2 className="section-title">Programs We Offer</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Take advantage of our free & useful programs tailored for teenage researchers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <a
              key={index}
              href={program.href}
              className="group block"
            >
              {/* Image */}
              <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-6 shadow-lg shadow-black/[0.06]">
                <img
                  src={program.image}
                  alt={program.title.replace("\n", " ")}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Title + Arrow */}
              <div className="flex items-end justify-between">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-tight whitespace-pre-line">
                  {program.title}
                </h3>
                <div className="w-10 h-10 rounded-full bg-foreground flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-5 h-5 text-background" />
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
