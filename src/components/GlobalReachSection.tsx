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
            <img
              src="https://sciencetalent.org/wp-content/uploads/2024/01/ISEF-Logo.png"
              alt="Regeneron ISEF"
              className="h-28 md:h-36 object-contain"
            />
            <img
              src="https://ec.europa.eu/research/participants/documents/downloadPublic?documentIds=080166e5c9e5f744&appId=PPGMS"
              alt="EU Contest for Young Scientists"
              className="h-20 md:h-24 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fallback = document.createElement('div');
                fallback.className = 'text-center';
                fallback.innerHTML = '<p class="text-2xl font-bold text-primary">EUCYS</p><p class="text-sm text-muted-foreground">EU Contest for Young Scientists</p>';
                e.currentTarget.parentNode?.appendChild(fallback);
              }}
            />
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
