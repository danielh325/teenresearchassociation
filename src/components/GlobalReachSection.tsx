const countries = [
  // Row 1: 5 flags
  { name: "South Korea", code: "kr" },
  { name: "United States", code: "us" },
  { name: "India", code: "in" },
  { name: "Philippines", code: "ph" },
  { name: "United Kingdom", code: "gb" },
  // Row 2: 6 flags
  { name: "Russia", code: "ru" },
  { name: "Singapore", code: "sg" },
  { name: "Nigeria", code: "ng" },
  { name: "Vietnam", code: "vn" },
  { name: "Czech Republic", code: "cz" },
  { name: "Tunisia", code: "tn" },
  // Row 3: 5 flags
  { name: "Canada", code: "ca" },
  { name: "Bosnia", code: "ba" },
  { name: "Turkey", code: "tr" },
  { name: "Ethiopia", code: "et" },
  { name: "Israel", code: "il" },
];

const flagUrl = (code: string) =>
  `https://flagcdn.com/w160/${code}.png`;

const GlobalReachSection = () => {
  const row1 = countries.slice(0, 5);
  const row2 = countries.slice(5, 11);
  const row3 = countries.slice(11, 16);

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

        {/* Content: centered together */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 mb-16">
          {/* Left text */}
          <div className="text-center md:text-left flex-shrink-0">
            <div className="w-10 h-10 mb-4 grid grid-cols-2 gap-1 mx-auto md:mx-0">
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Members from<br />16 Countries
            </h3>
            <p className="text-muted-foreground text-base leading-relaxed max-w-xs">
              Our organization spans 16 countries, and we are still growing every day
            </p>
          </div>

          {/* Right: flag grid rows */}
          <div className="flex flex-col items-center gap-4">
            {/* Row 1 - 5 flags, centered */}
            <div className="flex justify-center gap-4">
              {row1.map((country) => (
                <div
                  key={country.code}
                  className="w-14 h-14 md:w-[68px] md:h-[68px] rounded-full overflow-hidden shadow-md shadow-black/[0.08] border-2 border-white hover:scale-110 transition-transform cursor-pointer flex-shrink-0"
                  title={country.name}
                >
                  <img src={flagUrl(country.code)} alt={country.name} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            {/* Row 2 - 6 flags, centered */}
            <div className="flex justify-center gap-4">
              {row2.map((country) => (
                <div
                  key={country.code}
                  className="w-14 h-14 md:w-[68px] md:h-[68px] rounded-full overflow-hidden shadow-md shadow-black/[0.08] border-2 border-white hover:scale-110 transition-transform cursor-pointer flex-shrink-0"
                  title={country.name}
                >
                  <img src={flagUrl(country.code)} alt={country.name} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            {/* Row 3 - 5 flags, centered */}
            <div className="flex justify-center gap-4">
              {row3.map((country) => (
                <div
                  key={country.code}
                  className="w-14 h-14 md:w-[68px] md:h-[68px] rounded-full overflow-hidden shadow-md shadow-black/[0.08] border-2 border-white hover:scale-110 transition-transform cursor-pointer flex-shrink-0"
                  title={country.name}
                >
                  <img src={flagUrl(country.code)} alt={country.name} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Global Influence - two column: logos left, text right */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Competition Logos */}
          <div className="flex flex-col items-center gap-8">
            {/* ISEF Logo - text recreation */}
            <div className="text-center">
              <p className="text-xs font-semibold tracking-wider text-muted-foreground mb-1">REGENERON</p>
              <h4 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-red-500 via-yellow-500 to-orange-400 bg-clip-text text-transparent leading-none">
                ISEF
              </h4>
              <div className="flex items-center gap-2 mt-2">
                <div className="h-px flex-1 bg-muted-foreground/30" />
                <p className="text-[10px] tracking-wider text-muted-foreground font-medium">A PROGRAM OF</p>
                <div className="h-px flex-1 bg-muted-foreground/30" />
              </div>
              <p className="text-xs font-bold tracking-wider text-foreground/70 mt-1">SOCIETY FOR SCIENCE & THE PUBLIC</p>
            </div>

            {/* EUCYS Logo - text recreation with starburst */}
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 relative flex items-center justify-center">
                {/* Starburst shape */}
                <div className="absolute inset-0">
                  {[0, 30, 60, 90, 120, 150].map((deg) => (
                    <div
                      key={deg}
                      className="absolute top-1/2 left-1/2 w-1.5 h-14 -translate-x-1/2 -translate-y-1/2"
                      style={{ transform: `translate(-50%, -50%) rotate(${deg}deg)` }}
                    >
                      <div className="w-full h-2 bg-gradient-to-r from-red-500 via-yellow-400 to-blue-500 rounded-full" />
                      <div className="w-full h-2 bg-gradient-to-r from-green-500 via-purple-400 to-orange-400 rounded-full mt-auto absolute bottom-0" />
                    </div>
                  ))}
                </div>
                <div className="w-6 h-6 rounded-full bg-white z-10" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground leading-tight">EU Contest</p>
                <p className="text-lg font-bold text-foreground leading-tight">for Young Scientists</p>
              </div>
            </div>
          </div>

          {/* Right: Trophy icon + text */}
          <div>
            <svg className="w-10 h-10 text-foreground/70 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
              <path d="M4 22h16" />
              <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
              <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
              <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Global Influence
            </h3>
            <p className="text-muted-foreground text-base leading-relaxed">
              Our members have participated in multiple national/international science competitions including ISEF and EUCYS.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalReachSection;
