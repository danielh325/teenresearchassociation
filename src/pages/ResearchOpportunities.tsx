import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { ArrowRight } from "lucide-react";

interface Mentor {
  name: string;
  title: string;
  institution: string;
  bio: string;
  expertise: string[];
  highlight: string;
  category: string;
}

const mentors: Mentor[] = [
  {
    name: "Prof. Abebaw Fekadu Wassie",
    title: "Clinical Professor of Global Mental Health",
    institution: "Addis Ababa University & Brighton and Sussex Medical School",
    expertise: ["Clinical Trials", "Implementation Science", "Treatment-Resistant Depression", "Drug Discovery"],
    highlight: "Leads projects totaling over $30M in funding",
    bio: "A world-renowned leader who developed the 'Maudsley Staging Method' for treatment-resistant depression. He heads the World Bank-funded Africa Centre of Excellence in Therapeutic Discovery (CDT-Africa) at Tikur Anbessa Hospital — a 700-bed facility treating patients across East Africa.",
    category: "Medical & Health Sciences",
  },
  {
    name: "Dr. Fikru Tsehayneh",
    title: "Associate Professor & Head of Neurology",
    institution: "Addis Ababa University",
    expertise: ["Stroke & Vascular Neurology", "Neurodegenerative Diseases", "Quality-of-Care Research"],
    highlight: "Leads Ethiopia's most complex neurological cases at Tikur Anbessa Hospital",
    bio: "One of Ethiopia's few specialized stroke and vascular neurologists. His published research on neurodegenerative diseases and quality-of-care indicators for stroke patients directly shapes treatment protocols across the region.",
    category: "Medical & Health Sciences",
  },
  {
    name: "Prof. Kaleab Asres",
    title: "Professor of Pharmacognosy",
    institution: "Addis Ababa University",
    expertise: ["Ethnomedicine", "Anticancer Compounds", "Natural Product Chemistry", "Cytotoxicity Screening"],
    highlight: "International co-authorship network spanning Germany & the UK",
    bio: "Ethiopia's primary authority on ethnomedicine. His 2025 research isolates cytotoxic and anticancer compounds from indigenous plants — screening 22+ species against human breast, lung, bladder, and cervical cancer cell lines.",
    category: "Medical & Health Sciences",
  },
  {
    name: "Dr. Martha Yifiru Tachbelie",
    title: "Associate Professor, Information Science",
    institution: "AAU — PhD from Hamburg University",
    expertise: ["NLP for Under-Resourced Languages", "Speech-to-Speech Translation", "Multilingual ASR", "Healthcare AI"],
    highlight: "Google Faculty Research Award winner & ACL board member",
    bio: "A pioneering researcher in Natural Language Processing for Ethiopian languages. She developed end-to-end multilingual automatic speech recognition systems and speech-to-speech translation specifically for healthcare settings.",
    category: "Computer Science & AI",
  },
  {
    name: "Dr. Solomon Atnafu",
    title: "Associate Professor, Computer Science",
    institution: "AAU — Former CS Department Head",
    expertise: ["Information Retrieval", "Mobile Systems", "Machine Learning", "Satellite Imagery Analysis"],
    highlight: "Applied ML to satellite imagery for drought prediction across Ethiopia",
    bio: "Former Head of Computer Science and Associate Director of CITRI. His pioneering work applies machine learning to environmental data — using satellite imagery to predict drought and crop yields, directly impacting food security policy across the Horn of Africa.",
    category: "Computer Science & AI",
  },
  {
    name: "Dr. Fana Gebresenbet",
    title: "Director, Institute for Peace & Security Studies",
    institution: "Addis Ababa University",
    expertise: ["Political Economy", "Migration & Conflict", "Urbanization", "Security Policy"],
    highlight: "PI on UKRI-funded urbanization-conflict research project",
    bio: "Appointed Director of IPSS in April 2023 by the AAU President. He specializes in the political economy of development, leading a UKRI-funded project examining how rapid urbanization fuels conflict across Africa.",
    category: "Public Affairs & Economics",
  },
  {
    name: "Prof. Alemayehu Geda",
    title: "Professor of Macroeconomics & International Economics",
    institution: "Addis Ababa University — PhD from Erasmus University",
    expertise: ["African Debt Crisis", "Trade & Poverty", "Macroeconomic Modeling", "Development Economics"],
    highlight: "Consults for the African Development Bank — Ethiopia's leading macroeconomist",
    bio: "With 25+ years of research experience, he taught at the School of Oriental and African Studies (SOAS) in London and consults for the AfDB. Known for candid, evidence-based policy critiques on the impact of global shocks on household poverty across Africa.",
    category: "Public Affairs & Economics",
  },
  {
    name: "Prof. Ariaya Hymete",
    title: "Full Professor, Pharmacy",
    institution: "AAU — 37+ years of service",
    expertise: ["Natural Products Chemistry", "Bio-Materials", "Drug Delivery Systems", "Parasitology"],
    highlight: "Gold Medal for Best Researcher — Ethiopian Pharmaceutical Association",
    bio: "A Full Professor since 2016 with nearly four decades of service. His expertise bridges pharmacy and bio-materials research — from extracting bioplastics from Enset to developing novel drug delivery systems. Published in PLOS ONE.",
    category: "Engineering & Pharmacy",
  },
  {
    name: "Dr. Frehiwot Woldehanna",
    title: "Faculty, Biomedical Engineering",
    institution: "Addis Ababa University — AAiT",
    expertise: ["Bioinstrumentation", "Energy Systems", "Med-Tech Policy", "Government Regulation"],
    highlight: "Former Deputy Minister of Science & Higher Education",
    bio: "A rare combination of deep technical expertise in biomedical engineering and high-level policy experience. As Former Deputy Minister, she shaped Ethiopia's science and higher education strategy. Her current work focuses on bioinstrumentation and bridging med-tech innovation with government regulation.",
    category: "Engineering & Pharmacy",
  },
];

const MentorCard = ({ mentor, index }: { mentor: Mentor; index: number }) => {
  return (
    <article className="group relative">
      {/* Number */}
      <span className="absolute -left-2 -top-3 text-[10px] font-mono text-muted-foreground/40 tracking-widest">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="border-t border-border/60 pt-8 pb-10">
        {/* Category */}
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/50 font-medium mb-4">
          {mentor.category}
        </p>

        {/* Name */}
        <h3 className="text-xl md:text-2xl font-semibold text-foreground leading-tight mb-1 tracking-tight">
          {mentor.name}
        </h3>

        {/* Title & Institution */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-1">
          {mentor.title}
        </p>
        <p className="text-xs text-muted-foreground/50 mb-6">
          {mentor.institution}
        </p>

        {/* Bio */}
        <p className="text-sm text-muted-foreground/80 leading-[1.8] mb-6 max-w-xl">
          {mentor.bio}
        </p>

        {/* Expertise — simple inline text */}
        <p className="text-xs text-muted-foreground/40 leading-relaxed">
          {mentor.expertise.join(" · ")}
        </p>

        {/* Highlight */}
        <p className="mt-4 text-xs font-medium text-foreground/70 italic">
          "{mentor.highlight}"
        </p>
      </div>
    </article>
  );
};

const ResearchOpportunities = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-40 pb-32 bg-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.08),transparent_60%)]" />

        <div className="container mx-auto px-6 relative z-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/30 font-medium mb-8">
            Research Mentorship
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight max-w-3xl">
            Work with
            <br />
            world-leading
            <br />
            <span className="text-white/40">professors.</span>
          </h1>

          <p className="text-white/40 text-lg mt-8 max-w-lg leading-relaxed">
            Get matched with distinguished researchers from Addis Ababa University and international institutions.
          </p>

          <a
            href="#mentors"
            className="inline-flex items-center gap-2 mt-10 text-sm text-white/60 hover:text-white transition-colors group/link"
          >
            View mentors
            <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
          </a>

          {/* Stats — minimal */}
          <div className="flex gap-16 mt-20">
            {[
              ["9", "Mentors"],
              ["4", "Fields"],
              ["$30M+", "In Funding"],
            ].map(([value, label]) => (
              <div key={label}>
                <div className="text-2xl font-semibold text-white tracking-tight">{value}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/25 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentors */}
      <section id="mentors" className="py-24 md:py-32">
        <div className="container mx-auto px-6 max-w-4xl">
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/40 font-medium mb-2">
            Our Mentors
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight mb-20">
            Distinguished Faculty
          </h2>

          <div className="space-y-0">
            {mentors.map((mentor, i) => (
              <MentorCard key={mentor.name} mentor={mentor} index={i} />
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
