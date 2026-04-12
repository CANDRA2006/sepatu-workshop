import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Sarah M.", text: "The most comfortable shoes I've ever owned. I wear them every single day!", rating: 5 },
  { name: "James K.", text: "Sleek design and incredible quality. Got compliments on the first day.", rating: 5 },
  { name: "Emily R.", text: "Amazing value for the price. The materials feel premium and they're so lightweight.", rating: 4 },
];

const Testimonials = () => (
  <section className="py-24 bg-background">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 space-y-3"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          What Our Customers Say
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Real reviews from real people who love their Stride shoes
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="rounded-xl border border-border bg-card p-6 space-y-4"
            style={{ boxShadow: "var(--card-shadow)" }}
          >
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star
                  key={s}
                  size={16}
                  className={s < r.rating ? "fill-primary text-primary" : "text-border"}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed italic">"{r.text}"</p>
            <p className="text-sm font-semibold text-foreground">{r.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
