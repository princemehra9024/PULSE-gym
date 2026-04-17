import { motion } from "framer-motion";
import { Target, Flame, Users, Award, Clock, Dumbbell } from "lucide-react";

const stats = [
  { label: "Years Experience", value: "10+", icon: Clock },
  { label: "Expert Trainers", value: "12+", icon: Users },
  { label: "Active Members", value: "15K", icon: Award },
  { label: "Fitness Programs", value: "50+", icon: Dumbbell },
];

const cards = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To create the most results-driven training environment where every detail — from equipment to coaching — is optimized for peak human performance.",
  },
  {
    icon: Flame,
    title: "Our Vision",
    text: "A world where fitness is treated as a discipline, not a trend. We build athletes out of everyday professionals.",
  },
  {
    icon: Users,
    title: "Our Trainers",
    text: "12+ certified experts with combined 80+ years of experience in strength, conditioning, mobility, and sport-specific training.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div data-text-reveal>
              <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">
                01 // About Us
              </p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95] mb-8">
                BUILT FOR
                <br />
                <span className="text-gradient-primary">PERFORMANCE</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg" style={{ textWrap: "pretty" } as React.CSSProperties}>
              Pulse Fitness isn't just a gym — it's a precision-engineered environment
              for physical transformation. Founded in 2015 by elite athletes, we combine
              cutting-edge equipment with world-class coaching to deliver measurable results.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mt-10" data-stagger-grid>
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.03 }}
                  className="glow-card rounded-lg p-5 text-center"
                >
                  <stat.icon size={20} className="text-primary mx-auto mb-2" strokeWidth={1.5} />
                  <p className="font-mono text-2xl font-bold text-gradient-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="h-px mt-10 origin-left bg-gradient-to-r from-primary/30 to-primary/10" data-reveal-line />
          </div>

          <div className="grid gap-4" data-stagger-grid>
            {cards.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glow-card p-6 rounded-lg flex gap-5 group relative overflow-hidden"
              >
                {/* Left gradient border accent */}
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary to-primary/60 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
                <item.icon size={24} strokeWidth={1.5} className="text-primary shrink-0 mt-1 group-hover:drop-shadow-[0_0_8px_hsla(0,79%,52%,0.5)] transition-all duration-300" />
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-tight mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
