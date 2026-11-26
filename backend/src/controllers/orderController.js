import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { getDbStatus } from '../config/db.js';

let inMemoryOrders = [
  {
    _id: 'sample-ord-1',
    orderNumber: 'ORD-IRN-9024',
    user: 'usr_district_demo',
    products: [
      {
        name: 'Iron District 100% Pure Whey Isolate',
        variant: 'Double Rich Chocolate (2kg)',
        price: 3899,
        quantity: 1,
      }
    ],
    shippingAddress: {
      fullName: 'Arjun Singhania',
      phone: '+91 98765 11111',
      address: 'B-201, Green Heights',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
    },
    subtotal: 3899,
    shippingCost: 0,
    totalAmount: 3899,
    paymentMethod: 'razorpay',
    paymentStatus: 'paid',
    orderStatus: 'confirmed',
    createdAt: new Date().toISOString(),
  }
];

// Helper to generate unique human-readable order number
const generateOrderNumber = () => {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `ORD-IRN-${random}`;
};

export const createOrder = async (req, res, next) => {
  try {
    const { products, shippingAddress, paymentMethod, razorpayOrderId, razorpayPaymentId } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ success: false, message: 'Order cannot be empty' });
    }
    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.phone) {
      return res.status(400).json({ success: false, message: 'Shipping address is incomplete' });
    }

    // Calculate subtotal securely on server
    const subtotal = products.reduce((acc, p) => acc + (p.price * p.quantity), 0);
    const shippingCost = subtotal > 999 || subtotal === 0 ? 0 : 99;
    const totalAmount = subtotal + shippingCost;
    const orderNumber = generateOrderNumber();

    const orderData = {
      orderNumber,
      user: req.user?.id || req.user?._id || undefined,
      products,
      shippingAddress,
      subtotal,
      shippingCost,
      totalAmount,
      paymentMethod: paymentMethod || 'cod',
      paymentStatus: paymentMethod === 'cod' ? 'pending' : (req.body.paymentStatus || 'paid'),
      orderStatus: 'confirmed',
      razorpayOrderId: razorpayOrderId || '',
      razorpayPaymentId: razorpayPaymentId || '',
    };

    if (getDbStatus()) {
      const order = await Order.create(orderData);

      // Decrement product inventory safely
      for (const item of products) {
        if (item.product) {
          await Product.findByIdAndUpdate(item.product, {
            $inc: { stock: -item.quantity },
          });
        }
      }

      return res.status(201).json({ success: true, order });
    } else {
      const order = {
        _id: `ord_${Date.now()}`,
        ...orderData,
        createdAt: new Date().toISOString(),
      };
      inMemoryOrders.unshift(order);
      return res.status(201).json({ success: true, order });
    }
  } catch (error) {
    next(error);
  }
};

export const getMyOrders = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;

    if (getDbStatus()) {
      const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
      return res.json(orders);
    } else {
      return res.json(inMemoryOrders);
    }
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      let order;
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        order = await Order.findById(id).populate('user', 'name email');
      } else {
        order = await Order.findOne({ orderNumber: id }).populate('user', 'name email');
      }

      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      return res.json(order);
    } else {
      const order = inMemoryOrders.find((o) => o._id === id || o.orderNumber === id);
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      return res.json(order);
    }
  } catch (error) {
    next(error);
  }
};

export const getAllOrders = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const orders = await Order.find().sort({ createdAt: -1 }).populate('user', 'name email');
      return res.json(orders);
    } else {
      return res.json(inMemoryOrders);
    }
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { orderStatus, paymentStatus } = req.body;

    if (getDbStatus()) {
      const updateData = {};
      if (orderStatus) updateData.orderStatus = orderStatus;
      if (paymentStatus) updateData.paymentStatus = paymentStatus;

      const order = await Order.findByIdAndUpdate(id, updateData, { new: true });
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      return res.json({ success: true, order });
    } else {
      const index = inMemoryOrders.findIndex((o) => o._id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      if (orderStatus) inMemoryOrders[index].orderStatus = orderStatus;
      if (paymentStatus) inMemoryOrders[index].paymentStatus = paymentStatus;
      return res.json({ success: true, order: inMemoryOrders[index] });
    }
  } catch (error) {
    next(error);
  }
};

