import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';
import API from '../services/api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState(() => {
    try {
      const local = localStorage.getItem('iron_cart');
      return local ? JSON.parse(local) : [];
    } catch {
      return [];
    }
  });

  // Keep local storage synced
  useEffect(() => {
    localStorage.setItem('iron_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Sync cart with backend when user is logged in
  useEffect(() => {
    const syncBackendCart = async () => {
      if (!user) return;
      try {
        const res = await API.get('/cart');
        if (res.data && res.data.items && res.data.items.length > 0) {
          // Merge local guest cart and backend cart
          setCartItems((prev) => {
            const map = new Map();
            // Put server items first
            res.data.items.forEach((item) => {
              map.set(item.product._id || item.product, item);
            });
            // Merge local items
            prev.forEach((item) => {
              const id = item.product._id || item.product;
              if (map.has(id)) {
                const existing = map.get(id);
                map.set(id, { ...existing, quantity: Math.max(existing.quantity, item.quantity) });
              } else {
                map.set(id, item);
              }
            });
            return Array.from(map.values());
          });
        }
      } catch (err) {
        // Backend not ready or cart empty; keep local
      }
    };
    syncBackendCart();
  }, [user]);

  // Add item to cart
  const addToCart = (product, quantity = 1, selectedVariant = null) => {
    if (!product || product.stock <= 0) {
      toast.error('Item is currently out of stock.');
      return;
    }

    setCartItems((prevItems) => {
      const itemKey = selectedVariant 
        ? `${product._id}-${selectedVariant.name || selectedVariant}`
        : product._id;

      const existingIndex = prevItems.findIndex((item) => item.key === itemKey);

      let updated;
      if (existingIndex > -1) {
        const existing = prevItems[existingIndex];
        const newQty = existing.quantity + quantity;
        if (newQty > product.stock) {
          toast.error(`Only ${product.stock} units available in stock.`);
          return prevItems;
        }
        updated = [...prevItems];
        updated[existingIndex] = { ...existing, quantity: newQty };
      } else {
        if (quantity > product.stock) {
          toast.error(`Only ${product.stock} units available in stock.`);
          return prevItems;
        }
        updated = [
          ...prevItems,
          {
            key: itemKey,
            product: {
              _id: product._id,
              name: product.name,
              brand: product.brand,
              price: product.price,
              discountPrice: product.discountPrice || product.price,
              images: product.images,
              stock: product.stock,
              category: product.category,
            },
            variant: selectedVariant,
            price: product.discountPrice || product.price,
            quantity,
          },
        ];
      }

      // Persist to backend if logged in
      if (user) {
        API.post('/cart/items', {
          productId: product._id,
          quantity,
          variant: selectedVariant,
        }).catch((e) => console.warn('Could not sync cart to backend', e.message));
      }

      toast.success(`${product.name} added to cart!`);
      return updated;
    });
  };

  // Update item quantity
  const updateQuantity = (key, delta) => {
    setCartItems((prevItems) => {
      return prevItems
        .map((item) => {
          if (item.key === key) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            if (newQty > item.product.stock) {
              toast.error(`Max ${item.product.stock} items in stock.`);
              return item;
            }
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  // Remove item
  const removeFromCart = (key) => {
    setCartItems((prevItems) => {
      const removed = prevItems.find((i) => i.key === key);
      const filtered = prevItems.filter((item) => item.key !== key);
      if (removed) {
        toast.success(`Removed ${removed.product.name} from cart.`);
      }
      return filtered;
    });
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('iron_cart');
  };

  // Calculations
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.price || item.product?.discountPrice || item.product?.price || 0;
    return acc + itemPrice * item.quantity;
  }, 0);

  // Free shipping over 999 INR, otherwise 99 INR
  const shippingCost = subtotal > 999 || subtotal === 0 ? 0 : 99;
  const totalAmount = subtotal + shippingCost;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        itemCount,
        subtotal,
        shippingCost,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

