import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import logoVertical from "@/assets/logo-vertical.png";
import scheduleImg from "@/assets/conference/schedule.jpg";
import locationImg from "@/assets/conference/location.jpg";
import workshopsImg from "@/assets/conference/workshops.jpg";
import talksImg from "@/assets/conference/talks.jpg";
import showcaseImg from "@/assets/conference/showcase.jpg";
import submitImg from "@/assets/conference/submit.jpg";
import ScheduleFAQSection from "@/components/conference/ScheduleFAQSection";
import WorkshopsSection from "@/components/conference/WorkshopsSection";
import SpeakersSection from "@/components/conference/SpeakersSection";
import ProjectSubmissionSection from "@/components/conference/ProjectSubmissionSection";

const Conference = () => {
  return (
    <div className="min-h-screen bg-foreground">
      <SEOHead
        title="Teen Research Conference 2025"
        description="Join the best research conference for high school and middle school students. Workshops, talks, and project showcases — June 2025 at ICS Addis Ababa."
        path="/conference"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-primary/10 rounded-full blur-[100px] sm:blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-primary/5 rounded-full blur-[80px] sm:blur-[120px]" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div>
              <p className="text-primary text-xs sm:text-sm font-medium mb-3 sm:mb-4">June 2025</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
                Teen Research
                <br />
                <span className="text-primary">Conference</span>
              </h1>
              <p className="text-white/40 text-base sm:text-lg mt-4 sm:mt-6 max-w-md leading-relaxed">
                The best research conference for high schoolers & middle schoolers. Be the first one to get notified when the event opens.
              </p>

              {/* Email signup */}
              <div className="flex mt-6 sm:mt-8 max-w-md">
                <input
                  type="email"
                  placeholder="name@email.com"
                  className="flex-1 min-w-0 px-4 sm:px-5 py-2.5 sm:py-3 rounded-l-full bg-white/[0.08] border border-white/10 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-primary/50"
                />
                <button className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-r-full bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors whitespace-nowrap">
                  Get notified
                </button>
              </div>
            </div>

            <div className="hidden md:flex justify-center md:justify-end">
              <img
                src={logoVertical}
                alt="Teen Research Association"
                className="h-48 md:h-64 opacity-80"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid - Light Mode */}
      <section className="py-14 sm:py-20 glass-section-strong relative">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
              Schedule
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
              Basic Event <span className="text-muted-foreground/40">Informations</span>
            </h2>
          </div>

          {/* Bento Row 1 */}
          <div className="grid md:grid-cols-12 gap-4 mb-4">
            <div className="md:col-span-7 relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[240px] sm:min-h-[340px] flex flex-col justify-end group">
              <img src={scheduleImg} alt="Conference schedule" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
              <div className="relative p-5 sm:p-8">
                <span className="text-white/60 text-xs font-medium mb-2 block">Who to expect</span>
                <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold">Schedule</h3>
                <p className="text-white/50 text-xs sm:text-sm mt-2 max-w-xs">
                  The biggest research conference for middle school & high school students
                </p>
              </div>
            </div>

            <div className="md:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[240px] sm:min-h-[340px] flex flex-col group">
              <img src={locationImg} alt="ICS Addis Ababa campus" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/5" />
              <div className="relative p-5 sm:p-8 flex flex-col h-full">
                <span className="text-white/60 text-xs font-medium mb-2">Venue</span>
                <h3 className="text-white text-xl sm:text-2xl font-bold">Location</h3>
                <div className="mt-auto">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="text-white font-medium text-xs sm:text-sm">ICS Addis Ababa</span>
                  </div>
                  <p className="text-white/50 text-xs sm:text-sm">
                    International Community School of Addis Ababa, Ethiopia
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Row 2 */}
          <div className="grid md:grid-cols-12 gap-4 mb-4">
            <div className="hidden md:block md:col-span-5" />
            <div className="md:col-span-7 relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[200px] sm:min-h-[260px] flex flex-col justify-end group">
              <img src={submitImg} alt="Submit your research project" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
              <div className="relative p-5 sm:p-8">
                <span className="text-white/60 text-xs font-medium mb-2 block">Booking</span>
                <div className="flex items-end justify-between">
                  <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-bold">
                    Submit your
                    <br />
                    project
                  </h3>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/30">
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Row 3 */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { img: workshopsImg, alt: "Research workshops", label: "Learn", title: "Workshops", desc: "Reserve your place at one of this year's top research gatherings." },
              { img: talksImg, alt: "Exclusive talks", label: "Extras", title: "Exclusive Talks", desc: "Gain knowledge from specialists and pioneers in the industry." },
              { img: showcaseImg, alt: "Project showcase", label: "Discover", title: "Project Showcase", desc: "Showcasing the best research project received for the conference." },
            ].map((card) => (
              <div key={card.title} className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[240px] sm:min-h-[300px] flex flex-col justify-end group hover:shadow-xl transition-all duration-300">
                <img src={card.img} alt={card.alt} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/5" />
                <div className="relative p-5 sm:p-8">
                  <span className="text-white/60 text-xs font-medium mb-3 block">{card.label}</span>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-white text-lg sm:text-xl font-bold">{card.title}</h3>
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                  <p className="text-white/50 text-xs sm:text-sm">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ScheduleFAQSection />
      <WorkshopsSection />
      <SpeakersSection />
      <ProjectSubmissionSection />

      <Footer />
    </div>
  );
};

export default Conference;
