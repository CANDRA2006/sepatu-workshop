import { motion } from "framer-motion";
import { Sparkles, Shield, TrendingUp, DollarSign } from "lucide-react";

const benefits = [
  { icon: Sparkles, title: "Supreme Comfort", desc: "Engineered with memory foam insoles for all-day support." },
  { icon: Shield, title: "Premium Quality", desc: "Handcrafted with the finest materials built to last." },
  { icon: TrendingUp, title: "Always Trendy", desc: "Designs inspired by the latest fashion-forward trends." },
  { icon: DollarSign, title: "Affordable Luxury", desc: "Premium craftsmanship at prices that won't break the bank." },
];

const WhyChooseUs = () => (
  <section id="about" className="py-24 bg-secondary">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 space-y-3"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Why Choose Us
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          We're committed to delivering excellence in every step
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl p-6 text-center space-y-3"
            style={{ boxShadow: "var(--card-shadow)" }}
          >
            <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mx-auto">
              <b.icon className="text-accent-foreground" size={22} />
            </div>
            <h3 className="font-semibold text-foreground">{b.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
