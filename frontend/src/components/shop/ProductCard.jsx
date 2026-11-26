import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  if (!product) return null;

  const sellingPrice = product.discountPrice || product.price;
  const originalPrice = product.price;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const discountPercent = hasDiscount 
    ? Math.round(((originalPrice - sellingPrice) / originalPrice) * 100) 
    : 0;

  const isOutOfStock = product.stock <= 0;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, 1, product.variants?.[0] || null);
  };

  const imageSrc = product.images?.[0] || 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=600&q=80';

  return (
    <div className="group relative bg-dark-card border border-dark-border rounded-sm flex flex-col justify-between overflow-hidden hover-lift transition-all duration-300">
      
      {/* Top Media Container */}
      <Link to={`/shop/${product._id || product.slug}`} className="block relative aspect-square overflow-hidden bg-dark-secondary">
        <img
          src={imageSrc}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {hasDiscount && (
            <span className="badge-discount text-[11px]">
              {discountPercent}% OFF
            </span>
          )}
          {isOutOfStock ? (
            <span className="bg-red-950/80 text-red-400 border border-red-800 text-[10px] font-heading font-semibold uppercase px-2 py-0.5 rounded">
              Out of Stock
            </span>
          ) : (
            <span className="bg-emerald-950/80 text-emerald-400 border border-emerald-800 text-[10px] font-heading font-semibold uppercase px-2 py-0.5 rounded">
              In Stock
            </span>
          )}
        </div>
      </Link>

      {/* Content Container */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between">
        <div>
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-xs text-iron-muted uppercase tracking-wider mb-1.5 font-medium">
            <span>{product.brand}</span>
            <span className="text-[10px] text-iron-dim bg-dark-secondary px-2 py-0.5 rounded border border-dark-border">
              {product.category}
            </span>
          </div>

          {/* Product Title */}
          <Link to={`/shop/${product._id || product.slug}`} className="block">
            <h3 className="font-heading text-lg font-bold text-iron-white group-hover:text-accent transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Genuine Reviews (if available) */}
          {product.rating && product.numReviews ? (
            <div className="flex items-center space-x-1.5 mt-1.5 text-xs text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
              <span className="font-semibold text-iron-white">{product.rating}</span>
              <span className="text-iron-dim">({product.numReviews} verified)</span>
            </div>
          ) : null}
        </div>

        {/* Pricing & Actions */}
        <div className="pt-4 mt-3 border-t border-dark-border/60">
          <div className="flex items-baseline space-x-2 mb-3">
            <span className="text-xl font-heading font-bold text-iron-white">
              ₹{sellingPrice.toLocaleString('en-IN')}
            </span>
            {hasDiscount && (
              <span className="text-xs text-iron-dim line-through">
                ₹{originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              to={`/shop/${product._id || product.slug}`}
              className="w-full text-center py-2 px-3 text-xs font-heading font-semibold uppercase tracking-wider bg-dark-secondary hover:bg-accent/15 hover:text-accent text-iron-muted hover:border-accent border border-dark-border rounded-sm transition-colors"
            >
              Details
            </Link>
            
            <button
              onClick={handleQuickAdd}
              disabled={isOutOfStock}
              className={`w-full flex items-center justify-center space-x-1 py-2 px-3 text-xs font-heading font-semibold uppercase tracking-wider rounded-sm transition-all ${
                isOutOfStock
                  ? 'bg-dark-secondary text-iron-dim cursor-not-allowed border border-dark-border'
                  : 'bg-accent hover:bg-accent-hover text-white'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isOutOfStock ? 'Sold Out' : 'Add'}</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default ProductCard;

