import isefLogo from "@/assets/isef-logo.png";
import eucysLogo from "@/assets/eucys-logo.png";
import stsLogo from "@/assets/sts-logo.png";
import googleSfLogo from "@/assets/google-sf-logo.png";
import scienceOlympiadLogo from "@/assets/science-olympiad-logo.png";
import mitThinkLogo from "@/assets/mit-think-logo.png";
import societyForScienceLogo from "@/assets/society-for-science-logo.png";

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
  const row1 = countries.slice(0, 5);
  const row2 = countries.slice(5, 11);
  const row3 = countries.slice(11, 16);

  return (
    <section className="py-16 sm:py-24 glass-section relative">
      <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-white/20 pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <p className="section-label">GLOBAL REACH</p>
          <h2 className="section-title">Join the international community of teen researchers</h2>
          <p className="text-muted-foreground text-base sm:text-lg mt-4">
            70+ Members, 16 Countries, 12+ States
          </p>
        </div>

        {/* Countries + Flags */}
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-center md:gap-12 mb-16 sm:mb-20">
          <div className="text-center md:text-left flex-shrink-0">
            <div className="w-10 h-10 mb-4 grid grid-cols-2 gap-1 mx-auto md:mx-0">
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3">
              Members from<br />16 Countries
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-xs mx-auto md:mx-0">
              Our organization spans 16 countries, and we are still growing every day
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 sm:gap-4">
            {[row1, row2, row3].map((row, i) => (
              <div key={i} className="flex justify-center gap-2.5 sm:gap-4 flex-wrap">
                {row.map((country) => (
                  <div
                    key={country.code}
                    className="w-11 h-11 sm:w-14 sm:h-14 md:w-[68px] md:h-[68px] rounded-full overflow-hidden shadow-md shadow-black/[0.08] border-2 border-white/80 hover:scale-110 transition-transform cursor-pointer flex-shrink-0 backdrop-blur-sm"
                    title={country.name}
                  >
                    <img src={flagUrl(country.code)} alt={country.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Global Influence */}
        <div className="flex flex-col items-center gap-8 md:flex-row-reverse md:justify-center md:gap-14">
          <div className="text-center md:text-right flex-shrink-0 max-w-xs">
            <svg className="w-10 h-10 text-foreground/70 mb-4 mx-auto md:ml-auto md:mr-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
              <path d="M4 22h16" />
              <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
              <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
              <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3">
              Global Influence
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Our members have participated in multiple national and international science competitions and prestigious research programs.
            </p>
          </div>

          <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 flex-shrink-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 hover:scale-110 transition-transform duration-300 cursor-pointer" title="Regeneron ISEF">
              <img src={isefLogo} alt="Regeneron ISEF" className="w-14 sm:w-18 md:w-22 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" loading="lazy" />
            </div>
            <div className="absolute top-8 -left-2 hover:scale-110 transition-transform duration-300 cursor-pointer" title="EUCYS">
              <img src={eucysLogo} alt="EUCYS" className="w-10 sm:w-12 md:w-14 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" loading="lazy" />
            </div>
            <div className="absolute top-6 -right-2 hover:scale-110 transition-transform duration-300 cursor-pointer" title="Regeneron STS">
              <img src={stsLogo} alt="Regeneron STS" className="w-12 sm:w-14 md:w-18 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" loading="lazy" />
            </div>
            <div className="absolute bottom-10 left-0 hover:scale-110 transition-transform duration-300 cursor-pointer" title="Google Science Fair">
              <img src={googleSfLogo} alt="Google Science Fair" className="w-10 sm:w-12 md:w-16 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" loading="lazy" />
            </div>
            <div className="absolute -bottom-1 left-1/4 -translate-x-1/2 hover:scale-110 transition-transform duration-300 cursor-pointer" title="MIT THINK">
              <img src={mitThinkLogo} alt="MIT THINK" className="w-10 sm:w-12 md:w-14 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" loading="lazy" />
            </div>
            <div className="absolute bottom-10 -right-1 hover:scale-110 transition-transform duration-300 cursor-pointer" title="Science Olympiad">
              <img src={scienceOlympiadLogo} alt="Science Olympiad" className="w-10 sm:w-12 md:w-14 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" loading="lazy" />
            </div>
            <div className="absolute -bottom-2 right-1/4 translate-x-1/2 hover:scale-110 transition-transform duration-300 cursor-pointer" title="Society for Science">
              <img src={societyForScienceLogo} alt="Society for Science" className="w-12 sm:w-14 md:w-16 h-auto rounded-md object-contain opacity-80 hover:opacity-100 transition-opacity" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalReachSection;
