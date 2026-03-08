const partners = [
  { name: "Girl Up Convergence", initials: "GC" },
  { name: "Industeel Tech", initials: "IT" },
  { name: "Every STEM", initials: "ES" },
  { name: "Youth Research Initiative", initials: "YRI" },
  { name: "Scientia Research", initials: "SR" },
  { name: "Mementos of Memory", initials: "MM" },
  { name: "Yang Rowon", initials: "YR" },
  { name: "INO Global", initials: "IG" },
];

const PartnersSection = () => {
  return (
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label">OUR PARTNERS</p>
          <h2 className="section-title">Partnered Nonprofit Organizations</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {partners.map((partner, index) => (
            <a
              key={index}
              href="#"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/70 backdrop-blur-sm border border-black/[0.04] shadow-md shadow-black/[0.03] flex items-center justify-center overflow-hidden hover:scale-110 transition-transform duration-300"
              title={partner.name}
            >
              <span className="text-foreground font-bold text-sm">{partner.initials}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
