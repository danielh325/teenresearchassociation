const countries = [
  { name: "South Korea", flag: "🇰🇷" },
  { name: "United States", flag: "🇺🇸" },
  { name: "India", flag: "🇮🇳" },
  { name: "Philippines", flag: "🇵🇭" },
  { name: "Russia", flag: "🇷🇺" },
  { name: "Singapore", flag: "🇸🇬" },
  { name: "Nigeria", flag: "🇳🇬" },
  { name: "Canada", flag: "🇨🇦" },
  { name: "Bosnia", flag: "🇧🇦" },
  { name: "Turkey", flag: "🇹🇷" },
  { name: "Ethiopia", flag: "🇪🇹" },
  { name: "Israel", flag: "🇮🇱" },
  { name: "Germany", flag: "🇩🇪" },
  { name: "UK", flag: "🇬🇧" },
  { name: "Brazil", flag: "🇧🇷" },
  { name: "Japan", flag: "🇯🇵" },
];

const GlobalReachSection = () => {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-label">GLOBAL REACH</p>
          <h2 className="section-title">Join the international community of teen researchers</h2>
          <p className="text-muted-foreground text-lg mt-4">
            70+ Members, 16 Countries, 12+ States
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Members from 16 Countries
            </h3>
            <p className="text-muted-foreground">
              Our organization spans 16 countries, and we are still growing every day
            </p>
          </div>

          {/* Country Flags */}
          <div className="grid grid-cols-4 gap-4">
            {countries.map((country, index) => (
              <div
                key={index}
                className="aspect-square bg-secondary rounded-lg flex items-center justify-center text-4xl hover:scale-110 transition-transform cursor-pointer"
                title={country.name}
              >
                {country.flag}
              </div>
            ))}
          </div>
        </div>

        {/* Global Influence */}
        <div className="bg-secondary rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Global Influence
            </h3>
            <p className="text-muted-foreground max-w-xl">
              Our members have participated in multiple national/international science competitions including ISEF and EUCYS.
            </p>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
            <div className="w-full h-full bg-gradient-to-l from-primary/30 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalReachSection;
