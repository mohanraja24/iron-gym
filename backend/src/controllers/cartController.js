import Cart from '../models/Cart.js';
import { getDbStatus } from '../config/db.js';

let inMemoryCarts = new Map();

export const getCart = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;

    if (getDbStatus()) {
      let cart = await Cart.findOne({ user: userId }).populate('items.product');
      if (!cart) {
        cart = await Cart.create({ user: userId, items: [] });
      }
      return res.json(cart);
    } else {
      const items = inMemoryCarts.get(userId.toString()) || [];
      return res.json({ user: userId, items });
    }
  } catch (error) {
    next(error);
  }
};

export const addItem = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;
    const { productId, quantity = 1, variant } = req.body;

    if (getDbStatus()) {
      let cart = await Cart.findOne({ user: userId });
      if (!cart) {
        cart = new Cart({ user: userId, items: [] });
      }

      const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId && (!variant || item.variant?.name === variant?.name)
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ product: productId, quantity, variant });
      }

      await cart.save();
      const populated = await Cart.findById(cart._id).populate('items.product');
      return res.json(populated);
    } else {
      let items = inMemoryCarts.get(userId.toString()) || [];
      const index = items.findIndex((i) => i.product._id === productId || i.product === productId);
      if (index > -1) {
        items[index].quantity += quantity;
      } else {
        items.push({ product: productId, quantity, variant });
      }
      inMemoryCarts.set(userId.toString(), items);
      return res.json({ user: userId, items });
    }
  } catch (error) {
    next(error);
  }
};

export const removeItem = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;
    const { productId } = req.params;

    if (getDbStatus()) {
      let cart = await Cart.findOne({ user: userId });
      if (cart) {
        cart.items = cart.items.filter((i) => i.product.toString() !== productId);
        await cart.save();
      }
      return res.json(cart);
    } else {
      let items = inMemoryCarts.get(userId.toString()) || [];
      items = items.filter((i) => i.product !== productId);
      inMemoryCarts.set(userId.toString(), items);
      return res.json({ user: userId, items });
    }
  } catch (error) {
    next(error);
  }
};

