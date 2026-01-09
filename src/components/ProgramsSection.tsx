const programs = [
  {
    title: "Research Opportunities",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80",
  },
  {
    title: "Research Conference",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  },
  {
    title: "Research Scholarships",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
  },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-label">OUR PROGRAMS</p>
          <h2 className="section-title">Programs We Offer</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Take advantage of our free & useful programs tailored for teenage researchers
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <a
              key={index}
              href="#"
              className="program-card aspect-[3/4] relative group"
            >
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="program-card-overlay" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-foreground">{program.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
