import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { ArrowRight, Linkedin, Github, Mail, Instagram } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  bullets: string[];
  socials?: { type: "linkedin" | "github" | "mail" | "instagram"; url: string }[];
}

const chiefOfficers: TeamMember[] = [
  {
    name: "Hanseo Kim",
    role: "Founder & Board Member",
    bullets: [
      "Materials Science @ Northwestern",
      "Korea Minister of Trade, Industry and Energy Award",
      "1st Place, Taiwan International Science Fair",
      "ISEF Prize Winner, 2024 EU Contest for Young Scientists (EUCYS)",
    ],
    socials: [
      { type: "linkedin", url: "#" },
      { type: "instagram", url: "#" },
    ],
  },
  {
    name: "Eunchan Hwang",
    role: "Chief Operating Officer",
    bullets: [
      "Independently researching on Neuroscience × Machine Learning topics",
      "CRO of Youth Mentorship Project",
      "Project Empower Director of Youth Research Initiative",
      "Developed multiple school programs with probe data of 1000+ students at TERRA Environmental Research Institute",
    ],
  },
  {
    name: "Kirubel Endale",
    role: "Chief Research Officer",
    bullets: [
      "Researching the most effective mechanisms to prevent, detect, and respond to artificial pandemics",
      "Scholarship student at International Community School of Addis Ababa",
    ],
  },
  {
    name: "Eyosiyas Esuendale",
    role: "Chief Executive Officer",
    bullets: [
      "Scholarship student at International Community School of Addis Ababa",
      "Researching the most effective mechanisms to prevent, detect, and respond to artificial pandemics",
    ],
    socials: [{ type: "instagram", url: "#" }],
  },
];

const countryDirectors: TeamMember[] = [
  {
    name: "Cindy Wang",
    role: "Director of the United States 🇺🇸",
    bullets: [
      "Researcher at University of Central Missouri",
      "3-time AIME Qualifier",
      "Nontrivial Fellow",
      "Machine Learning researcher across multiple projects",
    ],
  },
  {
    name: "Ilya Sinkin",
    role: "Director of Russia 🇷🇺",
    bullets: [
      "Researcher in Moscow State University",
      "Research on autistic people's social behavior by modeling it on rats",
      "Working at hospital in Moscow",
      "Developed teaching materials on epilepsy",
    ],
    socials: [{ type: "mail", url: "#" }],
  },
  {
    name: "Joanna Calimag",
    role: "Director of the Philippines 🇵🇭",
    bullets: [
      "EmpowerSTEM Researcher",
      "Conducted a research paper in natural sciences (biology) and social development",
      "Attention-deficit/hyperactivity disorder (ADHD) researcher",
      "Part of different organizations focusing in STEM",
    ],
  },
  {
    name: "Anwita Agarwal",
    role: "Director of India 🇮🇳",
    bullets: [
      "Researched the Transformative Impact of Early Exposure to Education in Male Dominated Fields",
      "Recipient of the National Achievers Award 'Best Social Worker'",
      "Founder & President of Revolution Her",
    ],
    socials: [{ type: "instagram", url: "#" }],
  },
  {
    name: "Joshua Obayomi",
    role: "Director of Nigeria 🇳🇬",
    bullets: [
      "Researching clean cooking solutions and the various components that lead to effective implementation",
      "Developed several programs with coding in multiple languages",
    ],
    socials: [
      { type: "github", url: "#" },
      { type: "linkedin", url: "#" },
    ],
  },
  {
    name: "Bleddyn Mottershead",
    role: "Director of United Kingdom 🇬🇧",
    bullets: [
      "Researched methods to improve efficiency of Titanium Dioxide dye-sensitized solar cells",
      "First Prize in International Instructables Student Competition",
      "Non-Trivial Fellow",
    ],
    socials: [{ type: "linkedin", url: "#" }],
  },
  {
    name: "Isha Goyal",
    role: "Director of Canada 🇨🇦",
    bullets: [
      "CWSF '22 Finalist & Silver Medallion",
      "Research presented at Symbio 5.0 Symposium",
      "Researching healthcare response and innovation across multiple projects",
    ],
    socials: [{ type: "linkedin", url: "#" }],
  },
  {
    name: "Sara Smajić",
    role: "Director of Bosnia 🇧🇦",
    bullets: [
      "Bronze medalist at European Girls Mathematical Olympiad 2022",
      "Gold medalist at Iranian Combinatorial Olympiad 2022",
      "Bronze medalist at European Mathematical Cup 2021",
      "Silver medalist at Junior Balkan Mathematical Olympiad",
    ],
    socials: [{ type: "instagram", url: "#" }],
  },
];

const SocialIcon = ({ type }: { type: string }) => {
  switch (type) {
    case "linkedin":
      return <Linkedin className="w-3.5 h-3.5" />;
    case "github":
      return <Github className="w-3.5 h-3.5" />;
    case "mail":
      return <Mail className="w-3.5 h-3.5" />;
    case "instagram":
      return <Instagram className="w-3.5 h-3.5" />;
    default:
      return null;
  }
};

const TeamCard = ({ member }: { member: TeamMember }) => {
  return (
    <article className="group bg-background rounded-2xl border border-border/60 p-6 hover:shadow-lg hover:shadow-foreground/[0.04] hover:-translate-y-1 transition-all duration-500">
      {/* Initials avatar */}
      <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-foreground/60 text-lg font-semibold mb-5">
        {member.name
          .split(" ")
          .map((n) => n[0])
          .join("")}
      </div>

      {/* Name & Role */}
      <h3 className="text-lg font-semibold text-foreground leading-tight tracking-tight">
        {member.name}
      </h3>
      <p className="text-[13px] text-muted-foreground mt-0.5 mb-5">{member.role}</p>

      {/* Bullets */}
      <ul className="space-y-2 mb-5">
        {member.bullets.map((bullet, i) => (
          <li key={i} className="text-[12px] text-muted-foreground/60 leading-relaxed flex gap-2">
            <span className="text-muted-foreground/30 mt-[2px] flex-shrink-0">·</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Socials */}
      {member.socials && member.socials.length > 0 && (
        <div className="flex gap-2 pt-2">
          {member.socials.map((social, i) => (
            <a
              key={i}
              href={social.url}
              className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground/50 hover:text-foreground hover:bg-secondary/80 transition-colors"
            >
              <SocialIcon type={social.type} />
            </a>
          ))}
        </div>
      )}
    </article>
  );
};

const OurTeam = () => {
  // Chief Officers masonry
  const co1 = chiefOfficers.filter((_, i) => i % 2 === 0);
  const co2 = chiefOfficers.filter((_, i) => i % 2 === 1);

  // Country Directors masonry
  const cd1 = countryDirectors.filter((_, i) => i % 3 === 0);
  const cd2 = countryDirectors.filter((_, i) => i % 3 === 1);
  const cd3 = countryDirectors.filter((_, i) => i % 3 === 2);

  return (
    <div className="min-h-screen bg-secondary/30">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-40 pb-32 bg-foreground overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[120px]" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-sm mb-10">
            <span className="text-[11px] uppercase tracking-[0.25em] text-white/50 font-medium">
              Our Team
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight max-w-4xl">
            The team that makes
            <br />
            everything{" "}
            <span className="text-primary">possible.</span>
          </h1>

          <p className="text-white/40 text-lg mt-8 max-w-lg leading-relaxed">
            A global collective of young researchers, builders, and leaders united by a shared mission.
          </p>

          <a
            href="#officers"
            className="inline-flex items-center gap-2 mt-10 px-7 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
          >
            Meet the team
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <div className="flex gap-16 mt-20">
            {[
              ["12", "Members"],
              ["8+", "Countries"],
              ["4", "Officers"],
            ].map(([value, label]) => (
              <div key={label}>
                <div className="text-2xl font-semibold text-white tracking-tight">{value}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/25 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chief Officers */}
      <section id="officers" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto mb-20">
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/40 font-medium mb-2">
              Leadership
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
              Chief Officers
            </h2>
          </div>

          {/* Desktop masonry — 2 cols */}
          <div className="hidden md:grid grid-cols-2 gap-5 items-start max-w-3xl mx-auto">
            <div className="flex flex-col gap-5">
              {co1.map((m) => (
                <TeamCard key={m.name} member={m} />
              ))}
            </div>
            <div className="flex flex-col gap-5 mt-14">
              {co2.map((m) => (
                <TeamCard key={m.name} member={m} />
              ))}
            </div>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex flex-col gap-5">
            {chiefOfficers.map((m) => (
              <TeamCard key={m.name} member={m} />
            ))}
          </div>
        </div>
      </section>

      {/* Country Directors */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto mb-20">
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/40 font-medium mb-2">
              Global Presence
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
              Country Directors
            </h2>
          </div>

          {/* Desktop masonry — 3 cols */}
          <div className="hidden md:grid grid-cols-3 gap-5 items-start max-w-6xl mx-auto">
            <div className="flex flex-col gap-5">
              {cd1.map((m) => (
                <TeamCard key={m.name} member={m} />
              ))}
            </div>
            <div className="flex flex-col gap-5 mt-16">
              {cd2.map((m) => (
                <TeamCard key={m.name} member={m} />
              ))}
            </div>
            <div className="flex flex-col gap-5 mt-8">
              {cd3.map((m) => (
                <TeamCard key={m.name} member={m} />
              ))}
            </div>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex flex-col gap-5">
            {countryDirectors.map((m) => (
              <TeamCard key={m.name} member={m} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default OurTeam;
