import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-display text-2xl tracking-wider mb-4">LUCK</h3>
          <p className="font-body text-sm opacity-70 leading-relaxed">
            Curated fashion for the modern individual. Timeless pieces crafted with precision and care.
          </p>
        </div>
        <div>
          <h4 className="font-body text-xs tracking-[0.2em] uppercase mb-4">Shop</h4>
          <nav className="flex flex-col gap-2 font-body text-sm opacity-70">
            <Link to="/shop?category=women" className="hover:opacity-100 transition-opacity">Women</Link>
            <Link to="/shop?category=men" className="hover:opacity-100 transition-opacity">Men</Link>
            <Link to="/shop?category=kids" className="hover:opacity-100 transition-opacity">Kids</Link>
            <Link to="/shop" className="hover:opacity-100 transition-opacity">New Arrivals</Link>
          </nav>
        </div>
        <div>
          <h4 className="font-body text-xs tracking-[0.2em] uppercase mb-4">Company</h4>
          <nav className="flex flex-col gap-2 font-body text-sm opacity-70">
            <Link to="/about" className="hover:opacity-100 transition-opacity">About Us</Link>
            <Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link>
            <span>Careers</span>
            <span>Press</span>
          </nav>
        </div>
        <div>
          <h4 className="font-body text-xs tracking-[0.2em] uppercase mb-4">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" aria-label="Instagram" className="opacity-70 hover:opacity-100 transition-opacity"><Instagram size={20} /></a>
            <a href="#" aria-label="Facebook" className="opacity-70 hover:opacity-100 transition-opacity"><Facebook size={20} /></a>
            <a href="#" aria-label="Twitter" className="opacity-70 hover:opacity-100 transition-opacity"><Twitter size={20} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center font-body text-xs opacity-50 tracking-wider">
        © 2026 Luck Fashion Wear. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
