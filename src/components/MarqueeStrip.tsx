const items = [
  "STRENGTH",
  "CARDIO",
  "YOGA",
  "HIIT",
  "CROSSFIT",
  "BOXING",
  "CYCLING",
  "MOBILITY",
  "POWERLIFTING",
  "RECOVERY",
];

const MarqueeStrip = () => {
  const content = items.map((item, i) => (
    <span key={i} className="flex items-center gap-6 mx-6">
      <span className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tighter text-foreground/10 hover:text-primary/30 transition-colors duration-500 whitespace-nowrap cursor-default select-none">
        {item}
      </span>
      <span className="w-2 h-2 rounded-full bg-primary/30 shrink-0" />
    </span>
  ));

  return (
    <div className="relative overflow-hidden py-8 sm:py-12 border-y border-border/50">
      {/* Gradient fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />

      <div
        className="flex whitespace-nowrap"
        style={{
          animation: "marquee 30s linear infinite",
        }}
      >
        {content}
        {content}
      </div>
    </div>
  );
};

export default MarqueeStrip;
