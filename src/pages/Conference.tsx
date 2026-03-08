import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
import locationImg from "@/assets/conference/location.jpg";
import workshopsImg from "@/assets/conference/workshops.jpg";
import talksImg from "@/assets/conference/talks.jpg";
import showcaseImg from "@/assets/conference/showcase.jpg";
import submitImg from "@/assets/conference/submit.jpg";

const Conference = () => {
  return (
    <div className="min-h-screen bg-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-primary text-sm font-medium mb-4">June 2025</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
                Teen Research
                <br />
                <span className="text-primary">Conference</span>
              </h1>
              <p className="text-white/40 text-lg mt-6 max-w-md leading-relaxed">
                The best research conference for high schoolers & middle schoolers. Be the first one to get notified when the event opens.
              </p>

              {/* Email signup */}
              <div className="flex mt-8 max-w-md">
                <input
                  type="email"
                  placeholder="name@email.com"
                  className="flex-1 px-5 py-3 rounded-l-full bg-white/[0.08] border border-white/10 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-primary/50"
                />
                <button className="px-6 py-3 rounded-r-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
                  Get notified
                </button>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <img
                src={logoVertical}
                alt="Teen Research Association"
                className="h-48 md:h-64 opacity-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid - Light Mode */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
              Schedule
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
              Basic Event <span className="text-muted-foreground/40">Informations</span>
            </h2>
          </div>

          {/* Bento Row 1 */}
          <div className="grid md:grid-cols-12 gap-4 mb-4">
            {/* Schedule - Large */}
            <div className="md:col-span-7 relative rounded-3xl overflow-hidden min-h-[340px] flex flex-col justify-end group">
              <img src={scheduleImg} alt="Conference schedule" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
              <div className="relative p-8">
                <span className="text-white/60 text-xs font-medium mb-2 block">Who to expect</span>
                <h3 className="text-white text-3xl md:text-4xl font-bold">Schedule</h3>
                <p className="text-white/50 text-sm mt-2 max-w-xs">
                  The biggest research conference for middle school & high school students
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="md:col-span-5 relative rounded-3xl overflow-hidden min-h-[340px] flex flex-col group">
              <img src={locationImg} alt="ICS Addis Ababa campus" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/5" />
              <div className="relative p-8 flex flex-col h-full">
                <span className="text-white/60 text-xs font-medium mb-2">Venue</span>
                <h3 className="text-white text-2xl font-bold">Location</h3>
                <div className="mt-auto">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="text-white font-medium text-sm">ICS Addis Ababa</span>
                  </div>
                  <p className="text-white/50 text-sm">
                    International Community School of Addis Ababa, Ethiopia
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Row 2 */}
          <div className="grid md:grid-cols-12 gap-4 mb-4">
            <div className="md:col-span-5" />
            {/* Submit your project */}
            <div className="md:col-span-7 relative rounded-3xl overflow-hidden min-h-[260px] flex flex-col justify-end group">
              <img src={submitImg} alt="Submit your research project" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
              <div className="relative p-8">
                <span className="text-white/60 text-xs font-medium mb-2 block">Booking</span>
                <div className="flex items-end justify-between">
                  <h3 className="text-white text-2xl md:text-3xl font-bold">
                    Submit your
                    <br />
                    project
                  </h3>
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/30">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Row 3 */}
          <div className="grid md:grid-cols-3 gap-4">
            {/* Workshops */}
            <div className="relative rounded-3xl overflow-hidden min-h-[300px] flex flex-col justify-end group hover:shadow-xl transition-all duration-300">
              <img src={workshopsImg} alt="Research workshops" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/5" />
              <div className="relative p-8">
                <span className="text-white/60 text-xs font-medium mb-3 block">Learn</span>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-white text-xl font-bold">Workshops</h3>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-white/50 text-sm">
                  Reserve your place at one of this year's top research gatherings.
                </p>
              </div>
            </div>

            {/* Exclusive Talks */}
            <div className="relative rounded-3xl overflow-hidden min-h-[300px] flex flex-col justify-end group hover:shadow-xl transition-all duration-300">
              <img src={talksImg} alt="Exclusive talks" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/5" />
              <div className="relative p-8">
                <span className="text-white/60 text-xs font-medium mb-3 block">Extras</span>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-white text-xl font-bold">Exclusive Talks</h3>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-white/50 text-sm">
                  Gain knowledge from specialists and pioneers in the industry.
                </p>
              </div>
            </div>

            {/* Project Showcase */}
            <div className="relative rounded-3xl overflow-hidden min-h-[300px] flex flex-col justify-end group hover:shadow-xl transition-all duration-300">
              <img src={showcaseImg} alt="Project showcase" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/5" />
              <div className="relative p-8">
                <span className="text-white/60 text-xs font-medium mb-3 block">Discover</span>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-white text-xl font-bold">
                    Project Showcase
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-white/50 text-sm">
                  Showcasing the best research project received for the conference.
                </p>
              </div>
            </div>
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
