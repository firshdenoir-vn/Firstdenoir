import { useState, useMemo } from 'react';
import { Hero, ProductCard } from '../components';
import { products } from '../data/products';
import { Filter } from 'lucide-react';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'newest' | 'rating';

export function Shop() {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const collections = Array.from(new Set(products.map((p) => p.collection)));

  const sortedAndFilteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by collection
    if (selectedCollection) {
      result = result.filter((p) => p.collection === selectedCollection);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.reverse();
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [sortBy, selectedCollection]);

  return (
    <main>
      <Hero
        title="Our Complete Collection"
        subtitle="Explore our curated selection of fine fragrances"
      />

      <section className="py-16 bg-luxe-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters Bar */}
          <div className="mb-12 pb-8 border-b border-luxe-gold/20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden flex items-center gap-2 text-luxe-gold font-semibold"
              >
                <Filter size={20} />
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>

              {/* Desktop Filters */}
              <div className="hidden md:flex gap-4 items-center">
                <span className="text-luxe-light font-semibold">Filter:</span>
                <div className="flex gap-3 flex-wrap">
                  <button
                    onClick={() => setSelectedCollection(null)}
                    className={`px-4 py-2 rounded-sm font-medium transition ${
                      selectedCollection === null
                        ? 'bg-luxe-gold text-luxe-black'
                        : 'bg-luxe-gray text-luxe-light hover:bg-luxe-gold/20'
                    }`}
                  >
                    All
                  </button>
                  {collections.map((collection) => (
                    <button
                      key={collection}
                      onClick={() => setSelectedCollection(collection)}
                      className={`px-4 py-2 rounded-sm font-medium transition ${
                        selectedCollection === collection
                          ? 'bg-luxe-gold text-luxe-black'
                          : 'bg-luxe-gray text-luxe-light hover:bg-luxe-gold/20'
                      }`}
                    >
                      {collection}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div className="flex items-center gap-4">
                <label className="text-luxe-light font-semibold">Sort:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-4 py-2 bg-luxe-gray text-luxe-light border border-luxe-gold/30 rounded-sm focus:outline-none focus:border-luxe-gold transition"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            {/* Mobile Filters */}
            {showFilters && (
              <div className="md:hidden mt-6 pt-6 border-t border-luxe-gold/20 animate-slide-up">
                <div className="space-y-4">
                  <p className="text-luxe-light font-semibold text-sm uppercase">Collections</p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => setSelectedCollection(null)}
                      className={`px-4 py-2 rounded-sm font-medium transition ${
                        selectedCollection === null
                          ? 'bg-luxe-gold text-luxe-black'
                          : 'bg-luxe-gray text-luxe-light'
                      }`}
                    >
                      All
                    </button>
                    {collections.map((collection) => (
                      <button
                        key={collection}
                        onClick={() => {
                          setSelectedCollection(collection);
                          setShowFilters(false);
                        }}
                        className={`px-4 py-2 rounded-sm font-medium transition ${
                          selectedCollection === collection
                            ? 'bg-luxe-gold text-luxe-black'
                            : 'bg-luxe-gray text-luxe-light'
                        }`}
                      >
                        {collection}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Results Count */}
          <p className="text-luxe-light/70 mb-8 text-sm">
            Showing {sortedAndFilteredProducts.length} fragrance{sortedAndFilteredProducts.length !== 1 ? 's' : ''}
          </p>

          {/* Products Grid */}
          {sortedAndFilteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedAndFilteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-luxe-light/70 text-lg">
                No fragrances found. Try adjusting your filters.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
