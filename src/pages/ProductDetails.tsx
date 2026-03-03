import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { Star, ShoppingBag, Heart, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { ProductCard } from '../components';

export function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id || '0'));
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) {
    return (
      <main className="min-h-screen bg-luxe-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold text-white mb-4">
            Product Not Found
          </h1>
          <Link to="/shop" className="btn-luxury inline-block mt-8">
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const relatedProducts = products
    .filter((p) => p.collection === product.collection && p.id !== product.id)
    .slice(0, 3);

  return (
    <main className="bg-luxe-black pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          to="/shop"
          className="flex items-center gap-2 text-luxe-gold hover:text-luxe-light transition font-medium"
        >
          <ArrowLeft size={20} />
          Back to Shop
        </Link>
      </div>

      {/* Product Section */}
      <section className="py-12 bg-luxe-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="flex items-center justify-center bg-luxe-dark rounded-sm overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto object-cover max-h-96"
              />
            </div>

            {/* Details */}
            <div>
              <p className="text-luxe-gold text-sm font-semibold uppercase tracking-widest mb-4">
                {product.collection}
              </p>

              <h1 className="text-5xl font-serif font-bold text-white mb-6">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={
                        i < Math.floor(product.rating)
                          ? 'fill-luxe-gold text-luxe-gold'
                          : 'text-luxe-gray'
                      }
                    />
                  ))}
                </div>
                <span className="text-luxe-light/70">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              <p className="text-luxe-light/80 text-lg mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Price */}
              <div className="mb-8">
                <p className="text-5xl font-bold text-luxe-gold mb-2">
                  ${product.price}
                </p>
                <p className="text-luxe-light/60">{product.volume}</p>
              </div>

              {/* Fragrance Notes */}
              <div className="grid grid-cols-3 gap-6 mb-12 p-6 bg-luxe-dark rounded-sm">
                <div>
                  <p className="text-luxe-gold text-sm font-semibold uppercase mb-3">
                    Top Notes
                  </p>
                  <ul className="space-y-2">
                    {product.notes.top.map((note) => (
                      <li key={note} className="text-luxe-light/70 text-sm">
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-luxe-gold text-sm font-semibold uppercase mb-3">
                    Heart Notes
                  </p>
                  <ul className="space-y-2">
                    {product.notes.heart.map((note) => (
                      <li key={note} className="text-luxe-light/70 text-sm">
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-luxe-gold text-sm font-semibold uppercase mb-3">
                    Base Notes
                  </p>
                  <ul className="space-y-2">
                    {product.notes.base.map((note) => (
                      <li key={note} className="text-luxe-light/70 text-sm">
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center border border-luxe-gold/30 rounded-sm">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-6 py-3 hover:bg-luxe-gold/10 transition"
                  >
                    −
                  </button>
                  <span className="px-8 py-3 text-luxe-light font-semibold">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-6 py-3 hover:bg-luxe-gold/10 transition"
                  >
                    +
                  </button>
                </div>

                <button className="btn-luxury flex-1 flex items-center justify-center gap-3">
                  <ShoppingBag size={20} />
                  Add to Cart
                </button>

                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`px-8 py-3 border rounded-sm font-semibold transition ${
                    isWishlisted
                      ? 'bg-luxe-gold text-luxe-black border-luxe-gold'
                      : 'bg-transparent text-luxe-gold border-luxe-gold hover:bg-luxe-gold/10'
                  }`}
                >
                  <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Additional Info */}
              <div className="border-t border-luxe-gold/20 pt-8">
                <details className="mb-4">
                  <summary className="cursor-pointer font-semibold text-luxe-light hover:text-luxe-gold transition">
                    Shipping & Returns
                  </summary>
                  <p className="mt-4 text-luxe-light/70 text-sm">
                    Free shipping on orders over $100. 30-day money-back guarantee.
                  </p>
                </details>
                <details>
                  <summary className="cursor-pointer font-semibold text-luxe-light hover:text-luxe-gold transition">
                    Ingredients
                  </summary>
                  <p className="mt-4 text-luxe-light/70 text-sm">
                    Alcohol Denat., Perfume (Fragrance), Water, Linalool, Limonene,
                    Citral, Geraniol, Alpha-Isomethyl Ionone.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-24 bg-luxe-dark border-t border-luxe-gold/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title text-center mb-12">
              More from {product.collection}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
