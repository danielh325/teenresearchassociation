const countries = [
  { name: "South Korea", code: "kr" },
  { name: "United States", code: "us" },
  { name: "India", code: "in" },
  { name: "Philippines", code: "ph" },
  { name: "United Kingdom", code: "gb" },
  { name: "Russia", code: "ru" },
  { name: "Singapore", code: "sg" },
  { name: "Nigeria", code: "ng" },
  { name: "Vietnam", code: "vn" },
  { name: "Czech Republic", code: "cz" },
  { name: "Tunisia", code: "tn" },
  { name: "Canada", code: "ca" },
  { name: "Bosnia", code: "ba" },
  { name: "Turkey", code: "tr" },
  { name: "Ethiopia", code: "et" },
  { name: "Israel", code: "il" },
];

const flagUrl = (code: string) =>
  `https://flagcdn.com/w160/${code}.png`;

const GlobalReachSection = () => {
  return (
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-label">GLOBAL REACH</p>
          <h2 className="section-title">Join the international community of teen researchers</h2>
          <p className="text-muted-foreground text-lg mt-4">
            70+ Members, 16 Countries, 12+ States
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left text */}
          <div>
            <div className="w-10 h-10 mb-6 grid grid-cols-2 gap-1">
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Members from<br />16 Countries
            </h3>
            <p className="text-muted-foreground text-lg">
              Our organization spans 16 countries, and we are still growing every day
            </p>
          </div>

          {/* Flag circles grid */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {countries.map((country) => (
              <div
                key={country.code}
                className="w-16 h-16 md:w-[72px] md:h-[72px] rounded-full overflow-hidden shadow-md shadow-black/[0.06] border-2 border-white hover:scale-110 transition-transform cursor-pointer"
                title={country.name}
              >
                <img
                  src={flagUrl(country.code)}
                  alt={country.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Global Influence */}
        <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white/50 shadow-lg shadow-black/[0.03]">
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Global Influence
            </h3>
            <p className="text-muted-foreground max-w-xl">
              Our members have participated in multiple national/international science competitions including ISEF and EUCYS.
            </p>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10">
            <div className="w-full h-full bg-gradient-to-l from-primary/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalReachSection;
