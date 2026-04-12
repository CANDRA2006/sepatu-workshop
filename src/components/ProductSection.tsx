import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import shoe1 from "@/assets/shoe1.png";
import shoe2 from "@/assets/shoe2.png";
import shoe3 from "@/assets/shoe3.png";
import shoe4 from "@/assets/shoe4.png";
import shoe5 from "@/assets/shoe5.png";
import shoe6 from "@/assets/shoe6.png";

const products = [
  { name: "AeroFlow Runner", price: 129, image: shoe1 },
  { name: "Shadow Pro", price: 149, image: shoe2 },
  { name: "Urban Glide", price: 109, image: shoe3 },
  { name: "Blaze Max Air", price: 169, image: shoe4 },
  { name: "Navy Cruiser", price: 119, image: shoe5 },
  { name: "Retro Sprint", price: 139, image: shoe6 },
];

const ProductSection = () => (
  <section id="products" className="py-24 bg-background">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 space-y-3"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Featured Products
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Handpicked styles designed for every occasion
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, i) => (
          <motion.div
            key={product.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group rounded-xl border border-border bg-card p-5 transition-all hover:shadow-[var(--card-shadow-hover)] cursor-pointer"
            style={{ boxShadow: "var(--card-shadow)" }}
          >
            <div className="relative overflow-hidden rounded-lg bg-secondary aspect-square flex items-center justify-center mb-4">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                width={512}
                height={512}
                className="w-3/4 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
              />
            </div>
            <div className="flex items-end justify-between">
              <div>
                <h3 className="font-semibold text-foreground">{product.name}</h3>
                <p className="text-primary font-bold text-lg">${product.price}</p>
              </div>
              <button className="p-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                <ShoppingBag size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProductSection;
