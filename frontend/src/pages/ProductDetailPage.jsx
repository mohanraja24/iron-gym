import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  ChevronRight, 
  Star, 
  Minus, 
  Plus, 
  ArrowLeft 
} from 'lucide-react';
import { mockProducts } from '../data/mockData';
import ProductCard from '../components/shop/ProductCard';
import { useCart } from '../context/CartContext';
import API from '../services/api';
import toast from 'react-hot-toast';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  // Fetch product by ID or slug
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        // Try backend
        const res = await API.get(`/products/${id}`);
        if (res.data) {
          setProduct(res.data);
          if (res.data.variants && res.data.variants.length > 0) {
            setSelectedVariant(res.data.variants[0]);
          }
          setLoading(false);
          return;
        }
      } catch (err) {
        // Fallback to mock catalog
        const found = mockProducts.find((p) => p._id === id || p.slug === id);
        if (found) {
          setProduct(found);
          if (found.variants && found.variants.length > 0) {
            setSelectedVariant(found.variants[0]);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-dark-bg flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-3xl font-heading font-bold uppercase text-iron-white mb-4">
          Product Not Found
        </h2>
        <p className="text-sm text-iron-muted mb-6">
          The requested sports supplement or gear item might be out of catalog or relocated.
        </p>
        <Link
          to="/shop"
          className="px-6 py-3 bg-accent text-white font-heading uppercase font-bold text-xs rounded"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  const sellingPrice = selectedVariant?.price || product.discountPrice || product.price;
  const originalPrice = product.price;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - sellingPrice) / originalPrice) * 100)
    : 0;

  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    if (isOutOfStock) {
      toast.error('Item is out of stock.');
      return;
    }
    addToCart(product, quantity, selectedVariant);
  };

  const images = product.images && product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80'];

  const relatedProducts = mockProducts
    .filter((p) => p._id !== product._id && p.category === product.category)
    .slice(0, 4);

  return (
    <div className="bg-dark-bg text-iron-white min-h-screen">
      
      {/* Breadcrumb Navigation */}
      <div className="border-b border-dark-border bg-dark-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center space-x-2 text-xs text-iron-dim">
          <Link to="/" className="hover:text-iron-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" className="hover:text-iron-white transition-colors">Store</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-iron-white font-medium truncate max-w-xs">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Back Link */}
        <Link to="/shop" className="inline-flex items-center space-x-2 text-xs font-heading font-semibold uppercase text-iron-muted hover:text-accent mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Store Catalog</span>
        </Link>

        {/* Product Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT: GALLERY */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Main Featured Image */}
            <div className="relative aspect-square rounded-sm overflow-hidden bg-dark-secondary border border-dark-border">
              <img
                src={images[selectedImageIndex] || images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
              {hasDiscount && (
                <div className="absolute top-4 left-4 badge-discount text-xs">
                  {discountPercent}% OFF
                </div>
              )}
            </div>

            {/* Thumbnail Selectors */}
            {images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-20 h-20 rounded-sm overflow-hidden border-2 flex-shrink-0 transition-all ${
                      selectedImageIndex === idx ? 'border-accent scale-105' : 'border-dark-border opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-dark-border text-center">
              <div className="bg-dark-card border border-dark-border p-3 rounded-sm">
                <ShieldCheck className="w-5 h-5 text-accent mx-auto mb-1.5" />
                <span className="text-[11px] font-heading font-bold uppercase text-iron-white block">100% Genuine</span>
                <span className="text-[10px] text-iron-dim">Direct Authenticity</span>
              </div>
              <div className="bg-dark-card border border-dark-border p-3 rounded-sm">
                <Truck className="w-5 h-5 text-accent mx-auto mb-1.5" />
                <span className="text-[11px] font-heading font-bold uppercase text-iron-white block">Fast Dispatch</span>
                <span className="text-[10px] text-iron-dim">Ships within 24h</span>
              </div>
              <div className="bg-dark-card border border-dark-border p-3 rounded-sm">
                <RotateCcw className="w-5 h-5 text-accent mx-auto mb-1.5" />
                <span className="text-[11px] font-heading font-bold uppercase text-iron-white block">Easy Returns</span>
                <span className="text-[10px] text-iron-dim">7-Day Guarantee</span>
              </div>
            </div>

          </div>

          {/* RIGHT: PRODUCT INFO & PURCHASE CONTROLS */}
          <div className="lg:col-span-6 space-y-6">
            
            <div>
              <div className="flex items-center space-x-2 text-xs text-iron-muted uppercase font-semibold mb-2">
                <span className="text-accent">{product.brand}</span>
                <span>•</span>
                <span>{product.category}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-heading font-bold uppercase tracking-tight text-iron-white mb-3">
                {product.name}
              </h1>

              {/* Verified Reviews */}
              {product.rating && (
                <div className="flex items-center space-x-2 text-xs text-amber-400 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 stroke-none" />
                    ))}
                  </div>
                  <span className="font-bold text-iron-white">{product.rating}</span>
                  <span className="text-iron-dim">({product.numReviews} genuine reviews)</span>
                </div>
              )}

              {/* Price Display */}
              <div className="flex items-baseline space-x-3 pb-6 border-b border-dark-border">
                <span className="text-3xl sm:text-4xl font-heading font-bold text-iron-white">
                  ₹{sellingPrice.toLocaleString('en-IN')}
                </span>
                {hasDiscount && (
                  <span className="text-base text-iron-dim line-through">
                    ₹{originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {hasDiscount && (
                  <span className="text-xs font-bold text-accent font-heading uppercase">
                    Save ₹{(originalPrice - sellingPrice).toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </div>

            {/* Description Summary */}
            <p className="text-sm text-iron-muted leading-relaxed">
              {product.description}
            </p>

            {/* Variant Selector (if available) */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-iron-white">
                  Select Variant / Flavor:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedVariant(v)}
                      className={`px-4 py-2 text-xs font-heading uppercase font-semibold rounded-sm border transition-all ${
                        selectedVariant?.name === v.name
                          ? 'border-accent bg-accent/15 text-accent'
                          : 'border-dark-border bg-dark-card text-iron-muted hover:border-iron-white'
                      }`}
                    >
                      {v.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock Status */}
            <div>
              {isOutOfStock ? (
                <span className="inline-flex items-center text-xs font-heading font-bold uppercase text-red-600 bg-white border border-red-500 px-3 py-1 rounded shadow-sm">
                  Out of Stock
                </span>
              ) : (
                <span className="inline-flex items-center space-x-1.5 text-xs font-heading font-bold uppercase text-emerald-600 bg-white border border-emerald-500 px-3 py-1 rounded shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                  <span>In Stock ({product.stock} units available)</span>
                </span>
              )}
            </div>

            {/* Quantity Selector & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-dark-border">
              
              {/* Counter */}
              <div className="flex items-center border border-dark-border bg-dark-card rounded-sm w-36 justify-between p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1 || isOutOfStock}
                  className="p-2 text-iron-muted hover:text-iron-white disabled:opacity-30"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-heading font-bold text-base text-iron-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock || isOutOfStock}
                  className="p-2 text-iron-muted hover:text-iron-white disabled:opacity-30"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Action Button */}
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`flex-1 py-4 px-6 text-sm font-heading font-bold uppercase tracking-wider rounded-sm transition-all flex items-center justify-center space-x-2 ${
                  isOutOfStock
                    ? 'bg-dark-secondary text-iron-dim border border-dark-border cursor-not-allowed'
                    : 'bg-accent hover:bg-accent-hover text-white'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{isOutOfStock ? 'Sold Out' : 'Add to Cart'}</span>
              </button>

            </div>

          </div>

        </div>

        {/* SPECIFICATIONS & NUTRITIONAL INFO TABS */}
        <div className="mt-16 pt-12 border-t border-dark-border grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Specifications & Ingredients */}
          <div className="space-y-6">
            <h3 className="text-xl font-heading font-bold uppercase text-iron-white border-b border-dark-border pb-3">
              Formula & Ingredients
            </h3>

            {product.specifications && (
              <div className="space-y-2">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="flex justify-between py-2 text-xs border-b border-dark-border/40">
                    <span className="text-iron-dim uppercase font-semibold">{key}</span>
                    <span className="text-iron-white font-medium">{val}</span>
                  </div>
                ))}
              </div>
            )}

            {product.ingredients && (
              <div className="pt-2">
                <h4 className="text-xs font-heading font-bold uppercase text-iron-dim tracking-wider mb-2">
                  Complete Ingredients:
                </h4>
                <p className="text-xs text-iron-muted leading-relaxed bg-dark-card border border-dark-border p-4 rounded-sm">
                  {product.ingredients}
                </p>
              </div>
            )}

            {product.usage && (
              <div>
                <h4 className="text-xs font-heading font-bold uppercase text-iron-dim tracking-wider mb-2">
                  Suggested Direction of Use:
                </h4>
                <p className="text-xs text-iron-muted leading-relaxed bg-dark-card border border-dark-border p-4 rounded-sm">
                  {product.usage}
                </p>
              </div>
            )}
          </div>

          {/* Nutritional Breakdown Table */}
          <div>
            <h3 className="text-xl font-heading font-bold uppercase text-iron-white border-b border-dark-border pb-3 mb-6">
              Nutritional Facts
            </h3>

            {product.nutritionalInformation && product.nutritionalInformation.length > 0 ? (
              <div className="overflow-x-auto border border-dark-border rounded-sm bg-dark-card">
                <table className="w-full text-left text-xs">
                  <thead className="bg-dark-secondary border-b border-dark-border font-heading uppercase text-iron-dim">
                    <tr>
                      <th className="py-3 px-4">Nutrient</th>
                      <th className="py-3 px-4 text-right">Amount Per Serving</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-border/60">
                    {product.nutritionalInformation.map((item, idx) => (
                      <tr key={idx} className="hover:bg-dark-secondary/40">
                        <td className="py-2.5 px-4 font-medium text-iron-white">{item.nutrient}</td>
                        <td className="py-2.5 px-4 text-right text-iron-muted">{item.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-xs text-iron-dim italic">
                Nutritional facts not applicable for training accessories or hardware.
              </p>
            )}
          </div>

        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-dark-border">
            <h3 className="text-2xl font-heading font-bold uppercase text-iron-white mb-8">
              Related High-Performance Supplements
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel._id} product={rel} />
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};

export default ProductDetailPage;

