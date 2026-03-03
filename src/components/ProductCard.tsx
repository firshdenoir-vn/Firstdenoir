import { Link } from 'react-router-dom';
import { Star, ShoppingBag } from 'lucide-react';
import type { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="product-card group">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-luxe-gray h-80">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {product.featured && (
            <div className="absolute top-4 right-4 bg-luxe-gold text-luxe-black px-4 py-2 rounded-sm font-semibold text-sm">
              Featured
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-luxe-gold text-sm font-semibold uppercase tracking-wide mb-2">
            {product.collection}
          </p>
          <h3 className="text-xl font-serif font-bold text-white mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < Math.floor(product.rating)
                      ? 'fill-luxe-gold text-luxe-gold'
                      : 'text-luxe-gray'
                  }
                />
              ))}
            </div>
            <span className="text-luxe-light/70 text-sm">
              ({product.reviews} reviews)
            </span>
          </div>

          {/* Description */}
          <p className="text-luxe-light/70 text-sm mb-4 line-clamp-2">
            {product.description}
          </p>

          {/* Price and Button */}
          <div className="flex justify-between items-center">
            <div>
              <p className="text-luxe-gold text-2xl font-bold">${product.price}</p>
              <p className="text-luxe-light/60 text-xs">{product.volume}</p>
            </div>
            <button className="bg-luxe-gold text-luxe-black p-3 rounded-sm hover:shadow-lg hover:shadow-luxe-gold/50 transition-all duration-300">
              <ShoppingBag size={20} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
