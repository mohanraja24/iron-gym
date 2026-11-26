import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { getDbStatus } from '../config/db.js';

// Helper to generate JWT token
const generateToken = (id, role, name, email) => {
  return jwt.sign(
    { id, role, name, email },
    process.env.JWT_SECRET || 'iron_district_jwt_super_secret_key_2026_fitness_hub',
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

// @desc    Register a new customer account
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res, next) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide full name, email, phone, and password.',
      });
    }

    if (getDbStatus()) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email address already exists.',
        });
      }

      const passwordHash = await User.hashPassword(password);
      const user = await User.create({
        name,
        email,
        phone,
        passwordHash,
        role: 'customer', // Always customer on registration
      });

      const token = generateToken(user._id, user.role, user.name, user.email);

      res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
        },
      });
    } else {
      // In-memory demo account creation
      const fakeId = `usr_${Date.now()}`;
      const token = generateToken(fakeId, 'customer', name, email);
      res.status(201).json({
        success: true,
        token,
        user: {
          id: fakeId,
          name,
          email,
          phone,
          role: 'customer',
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user & return JWT token
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.',
      });
    }

    if (getDbStatus()) {
      const user = await User.findOne({ email }).select('+passwordHash');
      if (user) {
        const isMatch = await user.comparePassword(password);
        if (isMatch) {
          const token = generateToken(user._id, user.role, user.name, user.email);
          return res.json({
            success: true,
            token,
            user: {
              id: user._id,
              name: user.name,
              email: user.email,
              phone: user.phone,
              role: user.role,
              address: user.address,
            },
          });
        }
      }
    }

    // Built-in fallback convenience for testing admin / athlete credentials if not in DB
    if (email === 'admin@irondistrict.com' && password === 'admin123') {
      const adminId = 'adm_district_master';
      const token = generateToken(adminId, 'admin', 'Head Coach / Admin', email);
      return res.json({
        success: true,
        token,
        user: {
          id: adminId,
          name: 'Head Coach / Admin',
          email,
          phone: '+91 98765 00000',
          role: 'admin',
        },
      });
    }

    if (email === 'athlete@irondistrict.com' && password === 'athlete123') {
      const athleteId = 'ath_district_01';
      const token = generateToken(athleteId, 'customer', 'Rohan Sharma', email);
      return res.json({
        success: true,
        token,
        user: {
          id: athleteId,
          name: 'Rohan Sharma',
          email,
          phone: '+91 98765 43210',
          role: 'customer',
        },
      });
    }

    return res.status(401).json({
      success: false,
      message: 'Invalid email or password combination.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get currently logged in user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
};

// @desc    Update user profile details
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, address } = req.body;

    if (getDbStatus() && req.user._id) {
      const user = await User.findById(req.user._id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      if (name) user.name = name;
      if (phone) user.phone = phone;
      if (address) user.address = { ...user.address, ...address };

      const updated = await user.save();
      res.json({
        success: true,
        user: {
          id: updated._id,
          name: updated.name,
          email: updated.email,
          phone: updated.phone,
          role: updated.role,
          address: updated.address,
        },
      });
    } else {
      res.json({
        success: true,
        user: {
          ...req.user,
          name: name || req.user.name,
          phone: phone || req.user.phone,
          address: address || {},
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Logout user / clear token session
// @route   POST /api/auth/logout
// @access  Public
export const logout = (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully',
  });
};
