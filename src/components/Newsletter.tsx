import { Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section className="bg-gradient-to-r from-luxe-gold/10 to-luxe-gold/5 border-y border-luxe-gold/20 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-6">
          <Mail className="text-luxe-gold" size={40} />
        </div>

        <h2 className="section-title">Join Our Exclusive Circle</h2>
        <p className="section-subtitle mb-8">
          Be the first to discover new fragrances and exclusive offers
        </p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-3 bg-luxe-black border border-luxe-gold/30 rounded-sm text-luxe-light placeholder:text-luxe-light/40 focus:outline-none focus:border-luxe-gold transition"
            />
            <button
              type="submit"
              className="btn-luxury flex items-center gap-2 whitespace-nowrap"
            >
              Subscribe
              <ArrowRight size={18} />
            </button>
          </div>

          {submitted && (
            <p className="text-luxe-gold text-sm mt-4 animate-fade-in">
              ✓ Thank you for subscribing!
            </p>
          )}
        </form>

        <p className="text-luxe-light/50 text-sm mt-6">
          We promise to only send you our finest updates. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
