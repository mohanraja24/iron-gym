import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, subtotal, shippingCost, totalAmount } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="bg-dark-bg text-iron-white min-h-[75vh] flex items-center justify-center py-16">
        <div className="max-w-md mx-auto text-center px-4">
          <div className="w-20 h-20 bg-dark-card border border-dark-border rounded-full flex items-center justify-center mx-auto mb-6 text-iron-dim">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-heading font-bold uppercase text-iron-white mb-2">
            Your Cart is Empty
          </h2>
          <p className="text-sm text-iron-muted mb-8">
            You haven't added any sports nutrition or gear to your cart yet. Fuel your training today.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center space-x-2 px-8 py-3.5 bg-accent hover:bg-accent-hover text-white font-heading uppercase font-bold text-xs tracking-wider rounded-sm transition-all"
          >
            <span>Explore Iron Store</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-bg text-iron-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-dark-border pb-6 mb-8">
          <div>
            <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs block mb-1">
              Order Basket
            </span>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-iron-white">
              YOUR SHOPPING CART
            </h1>
          </div>
          <button
            onClick={clearCart}
            className="mt-3 sm:mt-0 text-xs text-iron-dim hover:text-red-400 font-semibold uppercase tracking-wider transition-colors"
          >
            Clear Entire Cart
          </button>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* ITEMS LIST (Left) */}
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((item) => {
              const unitPrice = item.price || item.product.discountPrice || item.product.price;
              const itemTotal = unitPrice * item.quantity;
              const imageSrc = item.product.images?.[0] || 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=400&q=80';

              return (
                <div 
                  key={item.key}
                  className="bg-dark-card border border-dark-border rounded-sm p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-5 hover:border-iron-muted transition-colors"
                >
                  {/* Media + Info */}
                  <div className="flex items-center space-x-4 w-full sm:w-auto">
                    <img
                      src={imageSrc}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-sm bg-dark-secondary flex-shrink-0 border border-dark-border"
                    />
                    <div>
                      <span className="text-[10px] text-accent font-heading uppercase font-semibold tracking-wider">
                        {item.product.brand}
                      </span>
                      <h3 className="font-heading text-lg font-bold uppercase text-iron-white line-clamp-1">
                        {item.product.name}
                      </h3>
                      {item.variant && (
                        <p className="text-xs text-iron-dim font-medium">
                          Variant: <span className="text-iron-white">{item.variant.name || item.variant}</span>
                        </p>
                      )}
                      <p className="text-sm font-heading font-bold text-iron-white mt-1">
                        ₹{unitPrice.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  {/* Quantity and Actions */}
                  <div className="flex items-center justify-between sm:justify-end space-x-6 w-full sm:w-auto border-t sm:border-t-0 border-dark-border/60 pt-3 sm:pt-0">
                    
                    {/* Stepper */}
                    <div className="flex items-center border border-dark-border bg-dark-secondary rounded-sm p-1">
                      <button
                        onClick={() => updateQuantity(item.key, -1)}
                        className="p-1 text-iron-muted hover:text-iron-white"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-heading font-bold text-iron-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.key, 1)}
                        className="p-1 text-iron-muted hover:text-iron-white"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Total */}
                    <div className="text-right min-w-[80px]">
                      <span className="text-sm font-heading font-bold text-iron-white block">
                        ₹{itemTotal.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {/* Delete */}
                    <button
                      onClick={() => removeFromCart(item.key)}
                      className="text-iron-dim hover:text-red-400 p-1.5 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                  </div>
                </div>
              );
            })}

            <div className="pt-4">
              <Link
                to="/shop"
                className="inline-flex items-center space-x-2 text-xs font-heading font-semibold uppercase text-iron-muted hover:text-accent transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Continue Shopping</span>
              </Link>
            </div>
          </div>

          {/* ORDER SUMMARY (Right) */}
          <div className="lg:col-span-4">
            <div className="bg-dark-card border border-dark-border rounded-sm p-6 space-y-6 sticky top-28">
              
              <h3 className="font-heading text-xl font-bold uppercase text-iron-white border-b border-dark-border pb-3">
                Order Summary
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between text-iron-muted">
                  <span>Cart Subtotal</span>
                  <span className="text-iron-white font-medium">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between text-iron-muted">
                  <span>Estimated Shipping</span>
                  {shippingCost === 0 ? (
                    <span className="text-emerald-400 font-bold uppercase font-heading">FREE (Over ₹999)</span>
                  ) : (
                    <span className="text-iron-white font-medium">₹{shippingCost}</span>
                  )}
                </div>

                {subtotal < 999 && (
                  <p className="text-[11px] text-accent/90 bg-accent/10 border border-accent/20 p-2 rounded">
                    Add ₹{(999 - subtotal).toLocaleString('en-IN')} more to unlock <strong>FREE Shipping</strong>!
                  </p>
                )}

                <div className="border-t border-dark-border pt-4 flex justify-between items-baseline">
                  <span className="text-sm font-heading font-bold uppercase text-iron-white">Final Total</span>
                  <span className="text-2xl font-heading font-bold text-iron-white">
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-accent hover:bg-accent-hover text-white font-heading font-bold uppercase tracking-wider text-sm rounded-sm transition-all flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="border-t border-dark-border pt-4 space-y-2 text-[11px] text-iron-dim">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Secure 256-bit Encrypted Checkout</span>
                </div>
                <p>Supports Razorpay UPI, Cards, NetBanking, and Cash on Delivery.</p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default CartPage;

