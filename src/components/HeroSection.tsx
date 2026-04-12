import { motion } from "framer-motion";
import heroShoe from "@/assets/hero-shoe.png";

const HeroSection = () => {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "var(--hero-gradient)" }}
    >
      <div className="container grid md:grid-cols-2 items-center gap-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-full bg-primary/10 text-accent-foreground">
            New Collection 2026
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight text-foreground text-balance">
            Step Into
            <br />
            Your <span className="text-primary">Style</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
            Discover the perfect blend of comfort and elegance. Crafted for those who move with purpose.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <button
              onClick={scrollToProducts}
              className="px-8 py-3.5 text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
            >
              Buy Now
            </button>
            <button
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3.5 text-sm font-semibold rounded-lg border border-border text-foreground hover:bg-secondary transition-colors"
            >
              Learn More
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          <img
            src={heroShoe}
            alt="Modern white sneaker shoe"
            width={1024}
            height={768}
            className="w-full max-w-lg animate-float drop-shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
