import { Hero, ProductCard, Newsletter } from '../components';
import { products } from '../data/products';
import { Sparkles, Leaf, Award } from 'lucide-react';

export function Home() {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 3);

  return (
    <main>
      {/* Hero Section */}
      <Hero
        title="Discover Luxury in Every Scent"
        subtitle="Elevate your senses with our exquisite collection of fine fragrances"
        ctaText="Shop Now"
        ctaLink="/shop"
      />

      {/* Why Choose Us */}
      <section className="py-24 bg-luxe-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Why Choose LUXE SCENT</h2>
            <p className="section-subtitle">
              Where art meets fragrance, and luxury becomes personal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxe-gold/10 rounded-full mb-6 group-hover:bg-luxe-gold/20 transition">
                <Award className="text-luxe-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-4">
                Artisan Crafted
              </h3>
              <p className="text-luxe-light/70">
                Each fragrance is meticulously crafted by master perfumers with decades of expertise
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxe-gold/10 rounded-full mb-6 group-hover:bg-luxe-gold/20 transition">
                <Leaf className="text-luxe-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-4">
                Ethically Sourced
              </h3>
              <p className="text-luxe-light/70">
                We source only the finest natural ingredients from sustainable and ethical suppliers worldwide
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxe-gold/10 rounded-full mb-6 group-hover:bg-luxe-gold/20 transition">
                <Sparkles className="text-luxe-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-4">
                Timeless Elegance
              </h3>
              <p className="text-luxe-light/70">
                Our fragrances transcend trends, creating a signature scent that becomes uniquely yours
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-luxe-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Most Coveted Fragrances</h2>
            <p className="section-subtitle">
              Discover the scents that define elegance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-16">
            <a
              href="/shop"
              className="btn-dark inline-flex items-center"
            >
              View All Fragrances
            </a>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-luxe-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-title mb-6">Crafted with Passion</h2>
              <p className="text-luxe-light/80 text-lg mb-6 leading-relaxed">
                Since 2010, LUXE SCENT has been redefining the art of fragrance. Our journey began with a simple philosophy: to create scents that tell stories and evoke emotions.
              </p>
              <p className="text-luxe-light/80 text-lg mb-8 leading-relaxed">
                Every bottle is a masterpiece, every scent a memory waiting to be created. We believe that fragrance is more than a product—it's an experience, a memory, a piece of your identity.
              </p>
              <a href="/about" className="btn-luxury">
                Learn Our Story
              </a>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&h=600&fit=crop"
                alt="LUXE SCENT Studio"
                className="rounded-sm shadow-2xl shadow-luxe-gold/20"
              />
              <div className="absolute -bottom-6 -right-6 w-40 h-40 border border-luxe-gold/30 rounded-sm"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </main>
  );
}
