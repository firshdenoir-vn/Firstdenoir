import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-luxe-black/95 backdrop-blur-sm border-b border-luxe-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            to="/"
            className="text-3xl font-serif font-bold luxury-text-gradient hover:opacity-80 transition"
          >
            LUXE SCENT
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/shop"
              className="text-luxe-light hover:text-luxe-gold transition font-medium"
            >
              Shop
            </Link>
            <Link
              to="/about"
              className="text-luxe-light hover:text-luxe-gold transition font-medium"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-luxe-light hover:text-luxe-gold transition font-medium"
            >
              Contact
            </Link>
          </nav>

          {/* Shopping Cart & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-luxe-light hover:text-luxe-gold transition">
              <ShoppingCart size={24} />
              <span className="absolute -top-1 -right-1 bg-luxe-gold text-luxe-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                0
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-luxe-light hover:text-luxe-gold transition"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-6 border-t border-luxe-gold/20 animate-slide-up">
            <Link
              to="/shop"
              className="block py-2 text-luxe-light hover:text-luxe-gold transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Shop
            </Link>
            <Link
              to="/about"
              className="block py-2 text-luxe-light hover:text-luxe-gold transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block py-2 text-luxe-light hover:text-luxe-gold transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
