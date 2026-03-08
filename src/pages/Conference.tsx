import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import logoVertical from "@/assets/logo-vertical.png";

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
              <p className="text-primary text-sm font-medium mb-4">June 2024</p>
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
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="mb-16">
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
            <div className="md:col-span-7 relative rounded-3xl overflow-hidden bg-gradient-to-br from-foreground to-foreground/90 p-8 min-h-[320px] flex flex-col justify-end group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-[80px]" />
              <span className="relative text-white/50 text-xs font-medium mb-2">Who to expect</span>
              <h3 className="relative text-white text-3xl md:text-4xl font-bold">Schedule</h3>
              <p className="relative text-white/40 text-sm mt-2 max-w-xs">
                The biggest research conference for middle school & high school students
              </p>
            </div>

            {/* Location */}
            <div className="md:col-span-5 rounded-3xl overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10 border border-border/60 p-8 min-h-[320px] flex flex-col group">
              <span className="text-muted-foreground/50 text-xs font-medium mb-2">Speakers</span>
              <h3 className="text-foreground text-2xl font-bold mb-auto">Location</h3>
              <p className="text-muted-foreground/60 text-sm">
                See where the event will take place and plan ahead (not set yet)
              </p>
            </div>
          </div>

          {/* Bento Row 2 */}
          <div className="grid md:grid-cols-12 gap-4 mb-4">
            <div className="md:col-span-5" />
            {/* Submit your project */}
            <div className="md:col-span-7 rounded-3xl overflow-hidden bg-gradient-to-br from-foreground via-foreground/95 to-primary/30 p-8 min-h-[240px] flex flex-col justify-end group relative">
              <div className="absolute top-0 left-1/2 w-60 h-60 bg-primary/15 rounded-full blur-[80px]" />
              <span className="relative text-white/50 text-xs font-medium mb-2">Booking</span>
              <div className="relative flex items-end justify-between">
                <h3 className="text-white text-2xl md:text-3xl font-bold">
                  Submit your
                  <br />
                  project
                </h3>
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Bento Row 3 */}
          <div className="grid md:grid-cols-3 gap-4">
            {/* Workshops */}
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-primary/5 to-background border border-border/60 p-8 min-h-[280px] flex flex-col justify-end group hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
              <span className="text-muted-foreground/50 text-xs font-medium mb-auto">Learn</span>
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-foreground text-xl font-bold">Workshops</h3>
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
              <p className="text-muted-foreground/60 text-sm">
                Reserve your place at one of this year's top research gatherings.
              </p>
            </div>

            {/* Exclusive Talks */}
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-foreground to-foreground/90 p-8 min-h-[280px] flex flex-col justify-end group hover:shadow-lg transition-all duration-300 relative">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[60px]" />
              <span className="relative text-white/50 text-xs font-medium mb-auto">Extras</span>
              <div className="relative flex items-center gap-3 mb-2">
                <h3 className="text-white text-xl font-bold">Exclusive Talks</h3>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
              <p className="relative text-white/40 text-sm">
                Gain knowledge from specialists and pioneers in the industry.
              </p>
            </div>

            {/* Project Showcase */}
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 p-8 min-h-[280px] flex flex-col justify-end group hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
              <span className="text-primary/50 text-xs font-medium mb-auto">Discover</span>
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-foreground text-xl font-bold">
                  Project
                  <br />
                  Showcase
                </h3>
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
              <p className="text-muted-foreground/60 text-sm">
                Showcasing the best research project received for the conference.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Conference;
