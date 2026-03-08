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

const competitions = [
  { name: "Regeneron ISEF", logo: isefLogo, size: "w-20 md:w-28" },
  { name: "EUCYS", logo: eucysLogo, size: "w-14 md:w-18" },
  { name: "Regeneron STS", logo: stsLogo, size: "w-18 md:w-24" },
  { name: "Google Science Fair", logo: googleSfLogo, size: "w-16 md:w-20" },
  { name: "Science Olympiad", logo: scienceOlympiadLogo, size: "w-14 md:w-18" },
  { name: "MIT THINK", logo: mitThinkLogo, size: "w-14 md:w-18" },
];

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

        {/* Countries + Flags */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 mb-20">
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

          <div className="flex flex-col items-center gap-4">
            {[row1, row2, row3].map((row, i) => (
              <div key={i} className="flex justify-center gap-4">
                {row.map((country) => (
                  <div
                    key={country.code}
                    className="w-14 h-14 md:w-[68px] md:h-[68px] rounded-full overflow-hidden shadow-md shadow-black/[0.08] border-2 border-white hover:scale-110 transition-transform cursor-pointer flex-shrink-0"
                    title={country.name}
                  >
                    <img src={flagUrl(country.code)} alt={country.name} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Global Influence - horizontal layout */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14">
          {/* Text - left side */}
          <div className="text-center md:text-left flex-shrink-0 max-w-xs">
            <svg className="w-10 h-10 text-foreground/70 mb-4 mx-auto md:mx-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
              <path d="M4 22h16" />
              <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
              <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
              <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Global Influence
            </h3>
            <p className="text-muted-foreground text-base leading-relaxed">
              Our members have participated in multiple national and international science competitions and prestigious research programs.
            </p>
          </div>

          {/* Cloud cluster - right side */}
          <div className="relative w-56 h-56 md:w-72 md:h-72 flex-shrink-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 hover:scale-110 transition-transform duration-300 cursor-pointer" title="Regeneron ISEF">
              <img src={isefLogo} alt="Regeneron ISEF" className="w-18 md:w-22 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </div>
            <div className="absolute top-8 -left-2 hover:scale-110 transition-transform duration-300 cursor-pointer" title="EUCYS">
              <img src={eucysLogo} alt="EUCYS" className="w-12 md:w-14 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </div>
            <div className="absolute top-6 -right-2 hover:scale-110 transition-transform duration-300 cursor-pointer" title="Regeneron STS">
              <img src={stsLogo} alt="Regeneron STS" className="w-14 md:w-18 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </div>
            <div className="absolute bottom-10 left-0 hover:scale-110 transition-transform duration-300 cursor-pointer" title="Google Science Fair">
              <img src={googleSfLogo} alt="Google Science Fair" className="w-12 md:w-16 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </div>
            <div className="absolute -bottom-1 left-1/4 -translate-x-1/2 hover:scale-110 transition-transform duration-300 cursor-pointer" title="MIT THINK">
              <img src={mitThinkLogo} alt="MIT THINK" className="w-12 md:w-14 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </div>
            <div className="absolute bottom-10 -right-1 hover:scale-110 transition-transform duration-300 cursor-pointer" title="Science Olympiad">
              <img src={scienceOlympiadLogo} alt="Science Olympiad" className="w-12 md:w-14 h-auto object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </div>
            <div className="absolute -bottom-2 right-1/4 translate-x-1/2 hover:scale-110 transition-transform duration-300 cursor-pointer" title="Society for Science">
              <img src={societyForScienceLogo} alt="Society for Science" className="w-14 md:w-16 h-auto rounded-md object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalReachSection;
