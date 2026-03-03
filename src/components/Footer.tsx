import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-luxe-dark border-t border-luxe-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold luxury-text-gradient mb-4">
              LUXE SCENT
            </h3>
            <p className="text-luxe-light/70 text-sm">
              Crafting timeless fragrances that capture the essence of elegance and sophistication.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-luxe-gold font-semibold mb-4 uppercase text-sm">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  All Fragrances
                </Link>
              </li>
              <li>
                <a href="#" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  Best Sellers
                </a>
              </li>
              <li>
                <a href="#" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  Collections
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-luxe-gold font-semibold mb-4 uppercase text-sm">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-luxe-gold font-semibold mb-4 uppercase text-sm">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-luxe-light/70 hover:text-luxe-gold transition text-sm">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-luxe-gold/20 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-luxe-light/50 text-sm mb-4 md:mb-0">
            © 2026 LUXE SCENT. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex gap-6">
            <a
              href="#"
              className="text-luxe-light/70 hover:text-luxe-gold transition"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="#"
              className="text-luxe-light/70 hover:text-luxe-gold transition"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="#"
              className="text-luxe-light/70 hover:text-luxe-gold transition"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
            <a
              href="#"
              className="text-luxe-light/70 hover:text-luxe-gold transition"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
