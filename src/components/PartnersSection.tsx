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
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-label">OUR PARTNERS</p>
          <h2 className="section-title">Partnered Nonprofit Organizations</h2>
        </div>

        {/* Partner Logos */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {partners.map((partner, index) => (
            <a
              key={index}
              href="#"
              className="partner-logo"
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
