import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  X, 
  Dumbbell, 
  ChevronDown, 
  RefreshCw,
  ShoppingBag
} from 'lucide-react';
import ProductCard from '../components/shop/ProductCard';
import { mockProducts, mockCategories } from '../data/mockData';
import API from '../services/api';

const ShopPage = () => {
  const [products, setProducts] = useState(mockProducts);
  const [loading, setLoading] = useState(false);

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [maxPrice, setMaxPrice] = useState(6000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Fetch live products from backend, fallback to authentic mock catalog
  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        setLoading(true);
        const res = await API.get('/products');
        if (res.data && res.data.products && res.data.products.length > 0) {
          setProducts(res.data.products);
        }
      } catch (err) {
        // Safe fallback
      } finally {
        setLoading(false);
      }
    };
    fetchCatalog();
  }, []);

  // Compute unique brands from current products
  const availableBrands = useMemo(() => {
    const brands = new Set(products.map((p) => p.brand).filter(Boolean));
    return ['All Brands', ...Array.from(brands)];
  }, [products]);

  // Filtered & Sorted products computation
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategory !== 'All Products' && p.category !== selectedCategory) {
        return false;
      }
      // Brand filter
      if (selectedBrand !== 'All Brands' && p.brand !== selectedBrand) {
        return false;
      }
      // Price filter
      const price = p.discountPrice || p.price;
      if (price > maxPrice) {
        return false;
      }
      // In stock filter
      if (inStockOnly && p.stock <= 0) {
        return false;
      }
      // Search filter (name, brand, category, description)
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name?.toLowerCase().includes(q);
        const matchesBrand = p.brand?.toLowerCase().includes(q);
        const matchesCat = p.category?.toLowerCase().includes(q);
        if (!matchesName && !matchesBrand && !matchesCat) return false;
      }
      return true;
    }).sort((a, b) => {
      const priceA = a.discountPrice || a.price;
      const priceB = b.discountPrice || b.price;
      if (sortBy === 'price-low') return priceA - priceB;
      if (sortBy === 'price-high') return priceB - priceA;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return 0; // featured default
    });
  }, [products, selectedCategory, selectedBrand, maxPrice, inStockOnly, searchQuery, sortBy]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Products');
    setSelectedBrand('All Brands');
    setMaxPrice(6000);
    setInStockOnly(false);
    setSortBy('featured');
    setCurrentPage(1);
  };

  return (
    <div className="bg-dark-bg text-iron-white min-h-screen">
      
      {/* Shop Header Banner */}
      <section className="relative py-16 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between">
            <div>
              <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs block mb-1">
                Authentic Sports Performance Nutrition
              </span>
              <h1 className="text-4xl sm:text-5xl font-heading font-bold uppercase tracking-tight text-iron-white">
                THE IRON STORE
              </h1>
              <p className="text-iron-muted text-sm sm:text-base max-w-xl mt-2">
                100% genuine sports supplements, Creapure creatine, isolate proteins, and heavy lifting accessories tested by athletes.
              </p>
            </div>

            {/* Quick Live Search Bar */}
            <div className="mt-6 md:mt-0 w-full md:w-80 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search supplements, gear..."
                className="w-full bg-dark-card border border-dark-border rounded-sm py-2.5 pl-10 pr-4 text-sm text-iron-white placeholder-iron-dim focus:outline-none focus:border-accent transition-colors"
              />
              <Search className="w-4 h-4 text-iron-dim absolute left-3.5 top-3" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-iron-dim hover:text-iron-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* DESKTOP SIDEBAR FILTERS */}
          <aside className="hidden lg:block space-y-8">
            
            <div className="flex items-center justify-between border-b border-dark-border pb-3">
              <h3 className="font-heading text-lg font-bold uppercase text-iron-white flex items-center space-x-2">
                <SlidersHorizontal className="w-4 h-4 text-accent" />
                <span>Filters</span>
              </h3>
              <button
                onClick={resetFilters}
                className="text-xs text-iron-dim hover:text-accent font-semibold flex items-center space-x-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-xs font-heading font-bold uppercase text-iron-white tracking-wider mb-3">
                Categories
              </h4>
              <div className="space-y-1">
                {mockCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setCurrentPage(1);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-sm transition-colors flex items-center justify-between ${
                      selectedCategory === cat
                        ? 'bg-accent text-white font-bold'
                        : 'text-iron-muted hover:text-iron-white hover:bg-dark-secondary'
                    }`}
                  >
                    <span>{cat}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="border-t border-dark-border pt-6">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-xs font-heading font-bold uppercase text-iron-white tracking-wider">
                  Max Price
                </h4>
                <span className="text-xs font-heading font-bold text-accent">
                  ₹{maxPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="6000"
                step="200"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-accent bg-dark-secondary cursor-pointer h-1.5 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-iron-dim mt-1">
                <span>₹500</span>
                <span>₹6,000</span>
              </div>
            </div>

            {/* Brand Filter */}
            <div className="border-t border-dark-border pt-6">
              <h4 className="text-xs font-heading font-bold uppercase text-iron-white tracking-wider mb-3">
                Brand
              </h4>
              <select
                value={selectedBrand}
                onChange={(e) => {
                  setSelectedBrand(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-dark-card border border-dark-border text-xs rounded-sm p-2.5 text-iron-white focus:outline-none focus:border-accent"
              >
                {availableBrands.map((b) => (
                  <option key={b} value={b} className="bg-dark-card text-iron-white">
                    {b}
                  </option>
                ))}
              </select>
            </div>

            {/* In-Stock Toggle */}
            <div className="border-t border-dark-border pt-6">
              <label className="flex items-center space-x-2.5 cursor-pointer text-xs text-iron-muted hover:text-iron-white">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="accent-accent w-4 h-4 rounded bg-dark-card border-dark-border"
                />
                <span className="font-medium">In-Stock Items Only</span>
              </label>
            </div>

          </aside>

          {/* MAIN PRODUCT GRID & CONTROLS */}
          <main className="lg:col-span-3">
            
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-dark-card border border-dark-border p-4 rounded-sm mb-6">
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                  className="lg:hidden inline-flex items-center space-x-2 px-3 py-1.5 bg-dark-secondary border border-dark-border text-xs font-heading uppercase text-iron-white rounded-sm"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-accent" />
                  <span>Filters</span>
                </button>
                <span className="text-xs text-iron-muted">
                  Showing <strong className="text-iron-white">{filteredProducts.length}</strong> items
                </span>
              </div>

              {/* Sorting */}
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-iron-dim uppercase font-semibold">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-dark-secondary border border-dark-border text-iron-white text-xs rounded-sm py-1.5 px-3 focus:outline-none focus:border-accent"
                >
                  <option value="featured">Featured / Best Match</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Verified Rating</option>
                </select>
              </div>

            </div>

            {/* Mobile Filters Dropdown Container */}
            {mobileFilterOpen && (
              <div className="lg:hidden bg-dark-card border border-dark-border p-5 rounded-sm mb-6 space-y-4 animate-fadeIn">
                <div className="flex justify-between items-center pb-2 border-b border-dark-border">
                  <span className="font-heading uppercase text-sm font-bold text-iron-white">Filter Catalog</span>
                  <button onClick={() => setMobileFilterOpen(false)} className="text-iron-dim hover:text-iron-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <label className="block text-xs uppercase font-heading text-iron-muted mb-1">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-dark-secondary border border-dark-border text-xs rounded p-2 text-iron-white"
                  >
                    {mockCategories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase font-heading text-iron-muted mb-1">Brand</label>
                  <select
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className="w-full bg-dark-secondary border border-dark-border text-xs rounded p-2 text-iron-white"
                  >
                    {availableBrands.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div className="flex justify-between pt-2">
                  <button
                    onClick={resetFilters}
                    className="text-xs text-iron-muted hover:text-iron-white uppercase font-heading"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="px-4 py-1.5 bg-accent text-white text-xs font-heading uppercase font-bold rounded"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            )}

            {/* Product Grid */}
            {paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-dark-card border border-dark-border rounded-sm py-16 px-6 text-center">
                <ShoppingBag className="w-12 h-12 text-iron-dim mx-auto mb-4 stroke-1" />
                <h3 className="font-heading text-xl font-bold uppercase text-iron-white mb-2">
                  No Supplements or Gear Found
                </h3>
                <p className="text-xs text-iron-muted max-w-sm mx-auto mb-6">
                  We couldn't find any items matching your selected criteria. Try resetting your filters or search keywords.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white text-xs font-heading font-bold uppercase tracking-wider rounded-sm transition-all"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2 mt-12 pt-6 border-t border-dark-border">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 200, behavior: 'smooth' });
                    }}
                    className={`w-9 h-9 rounded-sm text-xs font-heading font-bold transition-colors ${
                      currentPage === page
                        ? 'bg-accent text-white'
                        : 'bg-dark-card border border-dark-border text-iron-muted hover:text-iron-white hover:bg-dark-secondary'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            )}

          </main>

        </div>
      </div>

    </div>
  );
};

export default ShopPage;

