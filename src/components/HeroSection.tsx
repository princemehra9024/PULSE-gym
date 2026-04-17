import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useEffect, useRef } from "react";
import heroBg from "@/assets/hero-bg.jpg";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (val) => Math.round(val));
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      if (displayRef.current) {
        displayRef.current.textContent = `${v}${suffix}`;
      }
    });
    const controls = animate(count, target, { duration: 2.5, ease: "easeOut", delay: 3.5 });
    return () => {
      unsubscribe();
      controls.stop();
    };
  }, [count, target, suffix, rounded]);

  return <span ref={displayRef}>0{suffix}</span>;
}

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-start overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0" data-parallax>
        <img src={heroBg} alt="" className="w-full h-full object-cover scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-transparent" />
      </div>

      {/* Animated floating orbs — RED themed */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-[0.07]"
          style={{
            background: "radial-gradient(circle, hsl(0, 79%, 52%), transparent 70%)",
            top: "10%",
            right: "-10%",
          }}
          animate={{ y: [0, -40, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full opacity-[0.05]"
          style={{
            background: "radial-gradient(circle, hsl(0, 100%, 65%), transparent 70%)",
            bottom: "5%",
            left: "10%",
          }}
          animate={{ y: [0, 30, 0], x: [0, -15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 container-site w-full section-padding pt-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 2.5 }}
          className="max-w-3xl"
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 2.7 }}
            className="font-body text-xs uppercase tracking-widest text-primary mb-6"
          >
            Elite Performance Center
          </motion.p>
          <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black leading-[0.9] mb-8">
            <motion.span
              className="block overflow-hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 2.6, ease: [0.4, 0, 0.2, 1] }}
            >
              TRANSFORM
            </motion.span>
            <motion.span
              className="block overflow-hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 2.75, ease: [0.4, 0, 0.2, 1] }}
            >
              YOUR BODY,
            </motion.span>
            <motion.span
              className="block text-gradient-primary"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 2.9, ease: [0.4, 0, 0.2, 1] }}
            >
              ELEVATE YOUR LIFE
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 3.1 }}
            className="font-body text-muted-foreground text-lg sm:text-xl max-w-lg mb-10 leading-relaxed"
            style={{ textWrap: "pretty" } as React.CSSProperties}
          >
            Elite equipment. Expert coaching. No excuses. Join the 1% of high-performers at Pulse.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3.3 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-md text-sm uppercase tracking-widest font-bold btn-primary-glow text-primary-foreground"
            >
              Start Your Journey <ArrowRight size={16} strokeWidth={1.5} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 border border-border text-foreground px-8 py-4 rounded-md text-sm uppercase tracking-widest font-bold hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
            >
              <Play size={16} strokeWidth={1.5} /> View Classes
            </a>
          </motion.div>
        </motion.div>

        {/* Animated Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 3.5, ease: [0.4, 0, 0.2, 1] }}
          className="mt-20 grid grid-cols-2 sm:flex sm:flex-wrap gap-8 sm:gap-12"
        >
          {[
            { value: 15, suffix: "K+", label: "Members" },
            { value: 50, suffix: "+", label: "Classes Weekly" },
            { value: 12, suffix: "", label: "Expert Trainers" },
            { value: 24, suffix: "/7", label: "Access" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 3.5 + i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group"
            >
              <p className="font-sans text-3xl sm:text-4xl font-bold text-foreground tabular-nums">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="font-body text-xs uppercase tracking-widest text-muted-foreground mt-1">
                {stat.label}
              </p>
              <div className="h-px w-full mt-2 bg-gradient-to-r from-primary/40 to-primary/20 group-hover:from-primary group-hover:to-primary/60 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center pt-2"
        >
          <motion.div
            className="w-1 h-2 rounded-full bg-primary"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
