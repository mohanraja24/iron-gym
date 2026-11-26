import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { getDbStatus } from '../config/db.js';
import { inMemoryProducts } from './productController.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const totalOrders = await Order.countDocuments();
      const totalCustomers = await User.countDocuments({ role: 'customer' });
      const totalProducts = await Product.countDocuments({ isActive: true });
      const lowStockCount = await Product.countDocuments({ stock: { $lte: 5 } });

      const paidOrders = await Order.find({ paymentStatus: 'paid' });
      const totalRevenue = paidOrders.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);

      const recentOrders = await Order.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('user', 'name email');

      res.json({
        stats: {
          totalRevenue,
          totalOrders,
          totalCustomers,
          totalProducts,
          lowStockCount,
        },
        recentOrders,
      });
    } else {
      res.json({
        stats: {
          totalRevenue: 148500,
          totalOrders: 38,
          totalCustomers: 29,
          totalProducts: inMemoryProducts.length,
          lowStockCount: inMemoryProducts.filter((p) => p.stock <= 5).length,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });
      res.json(users);
    } else {
      res.json([
        {
          _id: 'usr-1',
          name: 'Rohan Sharma',
          email: 'rohan.s@gmail.com',
          phone: '+91 98765 43210',
          role: 'customer',
          createdAt: new Date().toISOString(),
        },
        {
          _id: 'adm-1',
          name: 'Head Coach / Admin',
          email: 'admin@irondistrict.com',
          phone: '+91 98765 00000',
          role: 'admin',
          createdAt: new Date().toISOString(),
        }
      ]);
    }
  } catch (error) {
    next(error);
  }
};

