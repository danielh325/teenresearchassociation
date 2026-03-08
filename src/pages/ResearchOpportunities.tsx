import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const mentors = [
  { name: "Dr. Sarah Chen", title: "MIT", field: "Molecular Biology", initials: "SC" },
  { name: "Dr. James Park", title: "Stanford", field: "Computer Science", initials: "JP" },
  { name: "Dr. Maria Rodriguez", title: "Harvard", field: "Neuroscience", initials: "MR" },
  { name: "Dr. David Kim", title: "Caltech", field: "Physics", initials: "DK" },
  { name: "Dr. Emily Watson", title: "Princeton", field: "Chemistry", initials: "EW" },
  { name: "Dr. Michael Osei", title: "Yale", field: "Environmental Science", initials: "MO" },
  { name: "Dr. Anika Patel", title: "Columbia", field: "Biomedical Engineering", initials: "AP" },
  { name: "Dr. Robert Liu", title: "Johns Hopkins", field: "Public Health", initials: "RL" },
  { name: "Dr. Hannah Lee", title: "UC Berkeley", field: "Data Science", initials: "HL" },
  { name: "Dr. Thomas Brown", title: "Carnegie Mellon", field: "Robotics", initials: "TB" },
  { name: "Dr. Priya Sharma", title: "UPenn", field: "Genetics", initials: "PS" },
  { name: "Dr. Alex Johnson", title: "Duke", field: "Cognitive Science", initials: "AJ" },
];

const accentColors = [
  "bg-primary/15 text-primary",
  "bg-emerald-500/15 text-emerald-600",
  "bg-violet-500/15 text-violet-600",
  "bg-amber-500/15 text-amber-600",
  "bg-rose-500/15 text-rose-600",
  "bg-cyan-500/15 text-cyan-600",
];

const ResearchOpportunities = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-20 bg-background">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-5">
            Apply to Work With World-Leading Professors
          </h1>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Join Us <span className="text-primary font-medium">Today</span> to Receive Exclusive Research Opportunities!
          </p>
          <a
            href="#mentors"
            className="inline-block px-10 py-3.5 rounded-full bg-foreground text-background font-semibold text-base hover:bg-foreground/90 transition-colors"
          >
            View Mentors
          </a>
        </div>
      </section>

      {/* Mentors Grid */}
      <section id="mentors" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <p className="section-label">OUR MENTORS</p>
            <h2 className="section-title">Research Mentors</h2>
            <p className="text-muted-foreground text-lg mt-2">
              Work directly with professors from top universities around the world.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {mentors.map((mentor, i) => {
              const color = accentColors[i % accentColors.length];
              return (
                <div
                  key={i}
                  className="group bg-card rounded-2xl border border-border/60 p-6 hover:shadow-xl hover:shadow-primary/[0.04] hover:-translate-y-1 transition-all duration-400 cursor-pointer"
                >
                  <div className={`w-16 h-16 rounded-full ${color} flex items-center justify-center text-lg font-bold mb-4`}>
                    {mentor.initials}
                  </div>
                  <h3 className="text-foreground font-semibold text-base mb-1">{mentor.name}</h3>
                  <p className="text-primary text-sm font-medium mb-1">{mentor.title}</p>
                  <p className="text-muted-foreground text-sm">{mentor.field}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default ResearchOpportunities;