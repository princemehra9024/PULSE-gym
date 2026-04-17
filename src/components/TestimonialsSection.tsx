import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Member since 2021",
    text: "Pulse completely changed my approach to fitness. The trainers don't just guide you — they build you. Down 30lbs and stronger than ever.",
    stars: 5,
  },
  {
    name: "David Chen",
    role: "Member since 2020",
    text: "The facility is unmatched. 24/7 access means I train on my schedule. The equipment quality is what you'd expect at an elite training center.",
    stars: 5,
  },
  {
    name: "Amara Osei",
    role: "Member since 2023",
    text: "The group classes are intense but incredibly motivating. I've never been more consistent with my training. The community here pushes you forward.",
    stars: 5,
  },
  {
    name: "Rajesh Sharma",
    role: "Member since 2022",
    text: "My Pulse transformed my fitness journey completely. The trainers are incredibly knowledgeable. In just six months, I've gained muscle and lost 12kg.",
    stars: 5,
  },
  {
    name: "Priya Verma",
    role: "Member since 2023",
    text: "The personalized training programs here are outstanding. Every workout is tailored to my goals. Best decision I ever made for my health!",
    stars: 5,
  },
  {
    name: "Vikram Singh",
    role: "Member since 2024",
    text: "Flexible timings and affordable plans without compromising quality. The supportive community keeps me motivated. I've built confidence along with muscles!",
    stars: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding overflow-hidden">
      <div className="container-site">
        <div className="mb-16" data-text-reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">06 // Testimonials</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
            REAL <span className="text-gradient-primary">RESULTS</span>
          </h2>
        </div>

        <div className="h-px mb-12 origin-left bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" data-reveal-line />
      </div>

      {/* Auto-scrolling marquee carousel */}
      <div className="relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />

        <div
          className="flex gap-6 whitespace-nowrap"
          style={{ animation: "marquee 40s linear infinite" }}
        >
          {[...testimonials, ...testimonials].map((t, idx) => (
            <motion.div
              key={`${t.name}-${idx}`}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="glow-card p-8 rounded-xl relative group inline-block w-[350px] sm:w-[400px] shrink-0 whitespace-normal"
            >
              {/* Top gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/50 via-primary/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <Quote size={24} strokeWidth={1} className="text-primary/20 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} size={14} strokeWidth={1.5} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6 text-sm">"{t.text}"</p>
              <div>
                <p className="font-bold text-sm uppercase tracking-tight">{t.name}</p>
                <p className="font-mono text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
