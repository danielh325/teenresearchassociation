import { Mic } from "lucide-react";

const SpeakersSection = () => {
  return (
    <section className="py-16 sm:py-24 bg-foreground border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
          Speakers
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white/80 tracking-tight mb-4 sm:mb-6">
          Featured Speakers
        </h2>
        <p className="text-white/30 text-base sm:text-lg max-w-lg mx-auto mb-10 sm:mb-16 leading-relaxed">
          Our speaker lineup is being finalized. Stay tuned for announcements on the incredible researchers and professionals joining us.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 max-w-3xl mx-auto">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-white/[0.04] border border-white/8 flex items-center justify-center">
                <Mic className="w-6 h-6 sm:w-8 sm:h-8 text-white/15" />
              </div>
              <div className="h-3 w-16 sm:w-20 rounded-full bg-white/[0.04]" />
              <div className="h-2 w-12 sm:w-14 rounded-full bg-white/[0.03]" />
            </div>
          ))}
        </div>

        <p className="text-primary/60 text-xs sm:text-sm mt-10 sm:mt-12 font-medium">Coming Soon</p>
      </div>
    </section>
  );
};

export default SpeakersSection;
