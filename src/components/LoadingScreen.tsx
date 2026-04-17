import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const counter = { val: 0 };
    gsap.to(counter, {
      val: 100,
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(counter.val)),
      onComplete: () => {
        // Split curtain exit
        const tl = gsap.timeline({ onComplete });
        tl.to(".loading-top-half", {
          yPercent: -100,
          duration: 0.8,
          ease: "power4.inOut",
        });
        tl.to(
          ".loading-bottom-half",
          {
            yPercent: 100,
            duration: 0.8,
            ease: "power4.inOut",
          },
          "<"
        );
      },
    });

    if (barRef.current) {
      gsap.to(barRef.current, {
        scaleX: 1,
        duration: 2,
        ease: "power2.inOut",
      });
    }
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center"
    >
      {/* Top half */}
      <div className="loading-top-half absolute top-0 left-0 right-0 h-1/2 bg-background" />
      {/* Bottom half */}
      <div className="loading-bottom-half absolute bottom-0 left-0 right-0 h-1/2 bg-background" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Animated grid lines */}
        <div className="absolute inset-0 -m-40 overflow-hidden opacity-20 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`h-${i}`}
              className="absolute h-px w-full"
              style={{
                top: `${15 + i * 15}%`,
                background: `linear-gradient(90deg, transparent, hsl(0, 79%, 52%), transparent)`,
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: i * 0.15, ease: "easeOut" }}
            />
          ))}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`v-${i}`}
              className="absolute w-px h-full"
              style={{
                left: `${15 + i * 15}%`,
                background: `linear-gradient(180deg, transparent, hsl(0, 100%, 65%), transparent)`,
              }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.2, delay: 0.3 + i * 0.15, ease: "easeOut" }}
            />
          ))}
        </div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="relative mb-12"
        >
          <h1 className="text-6xl sm:text-8xl font-black tracking-tighter uppercase">
            PULSE<span className="text-gradient-primary">.</span>
          </h1>
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="block text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mt-2"
          >
            Loading Experience
          </motion.span>
        </motion.div>

        {/* Progress bar */}
        <div className="w-64 sm:w-80 relative">
          <div className="h-[2px] bg-muted w-full rounded-full overflow-hidden">
            <div
              ref={barRef}
              className="h-full origin-left"
              style={{
                transform: "scaleX(0)",
                background: "linear-gradient(90deg, hsl(0, 79%, 52%), hsl(0, 100%, 65%))",
              }}
            />
          </div>
          <div className="flex justify-between mt-3">
            <span className="font-mono text-xs text-muted-foreground">INITIALIZING</span>
            <span className="font-mono text-sm text-gradient-primary font-bold tabular-nums">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
