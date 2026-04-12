import { Instagram, Twitter, Facebook } from "lucide-react";

const Footer = () => (
  <footer id="contact" className="bg-foreground text-background py-16">
    <div className="container">
      <div className="grid md:grid-cols-3 gap-10 mb-10">
        <div className="space-y-3">
          <h3 className="text-xl font-bold">
            STRIDE<span className="text-primary">.</span>
          </h3>
          <p className="text-sm opacity-60 max-w-xs leading-relaxed">
            Modern footwear for modern lives. Comfort, style, and quality in every step.
          </p>
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold text-sm uppercase tracking-wider opacity-60">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><a href="#home" className="hover:opacity-100 transition-opacity">Home</a></li>
            <li><a href="#products" className="hover:opacity-100 transition-opacity">Products</a></li>
            <li><a href="#about" className="hover:opacity-100 transition-opacity">About</a></li>
          </ul>
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold text-sm uppercase tracking-wider opacity-60">Contact</h4>
          <p className="text-sm opacity-80">hello@stride.com</p>
          <div className="flex gap-3 pt-1">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 pt-6 text-center text-xs opacity-50">
        © 2026 Stride. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
