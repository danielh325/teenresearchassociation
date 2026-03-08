import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

interface Mentor {
  name: string;
  title: string;
  department: string;
  initials: string;
  expertise: string;
  highlight: string;
  category: string;
}

const mentors: Mentor[] = [
  {
    name: "Prof. Abebaw Fekadu Wassie",
    title: "Clinical Professor of Global Mental Health",
    department: "CDT-Africa, AAU",
    initials: "AF",
    expertise: "Clinical trials, implementation science, treatment-resistant depression",
    highlight: "Leads projects totaling over $30M in funding",
    category: "Medical & Health Sciences",
  },
  {
    name: "Dr. Fikru Tsehayneh",
    title: "Associate Professor & Head of Neurology",
    department: "Addis Ababa University",
    initials: "FT",
    expertise: "Stroke & vascular neurology, neurodegenerative diseases",
    highlight: "Leads the most complex neurological cases in the region",
    category: "Medical & Health Sciences",
  },
  {
    name: "Prof. Kaleab Asres",
    title: "Professor of Pharmacognosy",
    department: "Addis Ababa University",
    initials: "KA",
    expertise: "Ethnomedicine, cytotoxic & anticancer compounds from indigenous plants",
    highlight: "Co-authorship network across Germany & the UK",
    category: "Medical & Health Sciences",
  },
  {
    name: "Dr. Martha Yifiru Tachbelie",
    title: "Associate Professor, Information Science",
    department: "AAU — PhD from Hamburg University",
    initials: "MT",
    expertise: "NLP for under-resourced languages, speech-to-speech translation",
    highlight: "Google Faculty Research Award winner",
    category: "Computer Science & AI",
  },
  {
    name: "Dr. Solomon Atnafu",
    title: "Associate Professor, Computer Science",
    department: "AAU — Former CS Dept Head",
    initials: "SA",
    expertise: "Information retrieval, mobile systems, ML for environmental data",
    highlight: "Applied ML to satellite imagery for drought prediction",
    category: "Computer Science & AI",
  },
  {
    name: "Dr. Fana Gebresenbet",
    title: "Interim Director, IPSS",
    department: "Addis Ababa University",
    initials: "FG",
    expertise: "Political economy, migration, conflict & urbanization",
    highlight: "PI on a UKRI-funded urbanization–conflict research project",
    category: "Public Affairs & Economics",
  },
  {
    name: "Prof. Alemayehu Geda",
    title: "Professor of Economics",
    department: "Addis Ababa University",
    initials: "AG",
    expertise: "Macroeconomics, African debt crisis, trade & poverty",
    highlight: "Consults for the African Development Bank",
    category: "Public Affairs & Economics",
  },
  {
    name: "Prof. Ariaya Hymete",
    title: "Full Professor, Pharmacy",
    department: "AAU — 37+ years of service",
    initials: "AH",
    expertise: "Natural products chemistry, bio-materials research",
    highlight: "Gold Medal for Best Researcher — Ethiopian Pharma Assoc.",
    category: "Engineering & Pharmacy",
  },
  {
    name: "Dr. Frehiwot Woldehanna",
    title: "Faculty, Biomedical Engineering",
    department: "AAiT — Former Deputy Minister",
    initials: "FW",
    expertise: "Bioinstrumentation, energy systems, med-tech policy",
    highlight: "Former Deputy Minister of Science & Higher Education",
    category: "Engineering & Pharmacy",
  },
];

const categoryColors: Record<string, string> = {
  "Medical & Health Sciences": "from-rose-500/20 to-rose-500/5 text-rose-600 border-rose-500/10",
  "Computer Science & AI": "from-primary/20 to-primary/5 text-primary border-primary/10",
  "Public Affairs & Economics": "from-amber-500/20 to-amber-500/5 text-amber-600 border-amber-500/10",
  "Engineering & Pharmacy": "from-emerald-500/20 to-emerald-500/5 text-emerald-600 border-emerald-500/10",
};

const initialsColors: Record<string, string> = {
  "Medical & Health Sciences": "bg-rose-500/15 text-rose-600",
  "Computer Science & AI": "bg-primary/15 text-primary",
  "Public Affairs & Economics": "bg-amber-500/15 text-amber-600",
  "Engineering & Pharmacy": "bg-emerald-500/15 text-emerald-600",
};

const badgeColors: Record<string, string> = {
  "Medical & Health Sciences": "bg-rose-500/10 text-rose-600",
  "Computer Science & AI": "bg-primary/10 text-primary",
  "Public Affairs & Economics": "bg-amber-500/10 text-amber-600",
  "Engineering & Pharmacy": "bg-emerald-500/10 text-emerald-600",
};

const MentorCard = ({ mentor }: { mentor: Mentor }) => {
  const initialsColor = initialsColors[mentor.category] || "bg-primary/15 text-primary";
  const badgeColor = badgeColors[mentor.category] || "bg-primary/10 text-primary";

  return (
    <div className="group bg-white/60 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg shadow-black/[0.03] p-6 hover:shadow-xl hover:shadow-primary/[0.06] hover:-translate-y-1 transition-all duration-500 cursor-pointer">
      {/* Category badge */}
      <div className={`inline-block px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider mb-4 ${badgeColor}`}>
        {mentor.category}
      </div>

      {/* Avatar + Name */}
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-14 h-14 rounded-2xl ${initialsColor} flex items-center justify-center text-lg font-bold flex-shrink-0`}>
          {mentor.initials}
        </div>
        <div className="min-w-0">
          <h3 className="text-foreground font-bold text-base leading-tight">{mentor.name}</h3>
          <p className="text-muted-foreground text-xs mt-1">{mentor.title}</p>
          <p className="text-muted-foreground/70 text-xs">{mentor.department}</p>
        </div>
      </div>

      {/* Expertise */}
      <p className="text-muted-foreground text-sm leading-relaxed mb-3">
        {mentor.expertise}
      </p>

      {/* Highlight */}
      <div className="bg-secondary/80 rounded-xl px-4 py-3 border border-border/40">
        <p className="text-foreground/80 text-xs font-medium leading-relaxed">
          ✦ {mentor.highlight}
        </p>
      </div>
    </div>
  );
};

const ResearchOpportunities = () => {
  // Split into 3 columns for masonry
  const col1 = mentors.filter((_, i) => i % 3 === 0);
  const col2 = mentors.filter((_, i) => i % 3 === 1);
  const col3 = mentors.filter((_, i) => i % 3 === 2);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-20 bg-background">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-5 max-w-4xl mx-auto leading-tight">
            Apply to Work With World-Leading Professors
          </h1>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Join Us <span className="text-primary font-semibold">Today</span> to Receive Exclusive Research Opportunities!
          </p>
          <a
            href="#mentors"
            className="inline-block px-10 py-3.5 rounded-full bg-foreground text-background font-semibold text-base hover:bg-foreground/90 transition-colors"
          >
            View Mentors
          </a>
        </div>
      </section>

      {/* Mentors — Staggered Masonry */}
      <section id="mentors" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <p className="section-label">OUR MENTORS</p>
            <h2 className="section-title">Research Mentors</h2>
            <p className="text-muted-foreground text-lg mt-2">
              Work directly with professors from top universities around the world.
            </p>
          </div>

          {/* Masonry grid with offset columns */}
          <div className="hidden md:grid grid-cols-3 gap-5 items-start">
            {/* Column 1 — normal start */}
            <div className="flex flex-col gap-5">
              {col1.map((mentor, i) => (
                <MentorCard key={i} mentor={mentor} />
              ))}
            </div>

            {/* Column 2 — offset down */}
            <div className="flex flex-col gap-5 mt-16">
              {col2.map((mentor, i) => (
                <MentorCard key={i} mentor={mentor} />
              ))}
            </div>

            {/* Column 3 — offset further */}
            <div className="flex flex-col gap-5 mt-8">
              {col3.map((mentor, i) => (
                <MentorCard key={i} mentor={mentor} />
              ))}
            </div>
          </div>

          {/* Mobile: single column */}
          <div className="md:hidden flex flex-col gap-5">
            {mentors.map((mentor, i) => (
              <MentorCard key={i} mentor={mentor} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default ResearchOpportunities;