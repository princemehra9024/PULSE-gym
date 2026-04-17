import { motion } from "framer-motion";
import { Check, Crown, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "29",
    period: "/mo",
    features: ["Full gym access", "Locker room access", "Free WiFi", "Mobile app"],
    popular: false,
  },
  {
    name: "Elite",
    price: "79",
    period: "/mo",
    features: [
      "Everything in Starter",
      "Unlimited group classes",
      "2 PT sessions/month",
      "Nutrition plan",
      "Recovery zone access",
      "Priority booking",
    ],
    popular: true,
  },
  {
    name: "Pro",
    price: "149",
    period: "/mo",
    features: [
      "Everything in Elite",
      "Unlimited PT sessions",
      "Custom meal plans",
      "Performance tracking",
      "Guest passes (4/mo)",
      "Dedicated coach",
    ],
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="section-padding">
      <div className="container-site">
        <div className="mb-16 text-left" data-text-reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">03 // Pricing</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
            INVEST IN <span className="text-gradient-primary">YOURSELF</span>
          </h2>
        </div>

        <div className="h-px mb-12 origin-left bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" data-reveal-line />

        <div className="grid md:grid-cols-3 gap-4" data-stagger-grid>
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`relative rounded-xl p-8 flex flex-col group overflow-hidden ${
                plan.popular ? "glow-card" : "glass-surface"
              }`}
              style={plan.popular ? { animation: "glow-pulse 3s ease-in-out infinite" } : {}}
            >
              {plan.popular && (
                <span className="absolute -top-px left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-primary/60" />
              )}
              {plan.popular && (
                <span className="absolute top-4 right-4 bg-primary text-primary-foreground font-body text-[10px] uppercase px-3 py-1 rounded-full tracking-wider flex items-center gap-1 font-bold">
                  <Crown size={10} /> Most Popular
                </span>
              )}
              <h3 className="text-lg font-bold uppercase tracking-tight mb-4 flex items-center gap-2">
                {plan.name}
                {plan.popular && <Sparkles size={16} className="text-primary" />}
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-mono text-5xl font-bold tabular-nums text-gradient-primary">${plan.price}</span>
                <span className="text-muted-foreground text-sm">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check size={16} strokeWidth={1.5} className="text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`block text-center py-3 rounded-lg text-sm uppercase tracking-widest font-bold transition-all duration-300 ${
                  plan.popular
                    ? "btn-primary-glow text-primary-foreground"
                    : "border border-border text-foreground hover:border-primary/50 hover:bg-primary/5"
                }`}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
