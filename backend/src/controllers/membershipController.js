import Membership from '../models/Membership.js';
import { getDbStatus } from '../config/db.js';

let inMemoryMemberships = [
  {
    _id: 'plan-monthly',
    name: 'Starter Monthly',
    duration: '1 Month',
    price: 2499,
    originalPrice: 2999,
    popular: false,
    onlinePaymentSupported: true,
    description: 'Ideal for getting started or trying out the facility without long-term commitment.',
    features: [
      'Full floor access (Gym + Cardio Area)',
      'Standard locker room and shower access',
      '1 Initial fitness assessment & body composition scan',
      'Free high-speed Wi-Fi & water station'
    ],
    isActive: true,
  },
  {
    _id: 'plan-quarterly',
    name: 'Quarterly Athlete',
    duration: '3 Months',
    price: 6499,
    originalPrice: 8999,
    popular: false,
    onlinePaymentSupported: true,
    description: 'The sweet spot for building tangible muscle mass and noticeable cardiovascular improvements.',
    features: [
      'Everything in Starter Monthly plan',
      '2 One-on-one personal training orientation sessions',
      '10% Discount on all supplements at the Iron Store',
      'Free locker rental during workout sessions'
    ],
    isActive: true,
  },
  {
    _id: 'plan-half-yearly',
    name: 'Semi-Annual Pro',
    duration: '6 Months',
    price: 11499,
    originalPrice: 15999,
    popular: true,
    onlinePaymentSupported: true,
    description: 'Our most popular plan for athletes who understand that genuine transformation takes time.',
    features: [
      'Unlimited floor, turf, and sauna recovery access',
      '4 Personal training coaching sessions',
      'Monthly DXA body composition scan',
      '15% Discount on all supplements & merchandise',
      'Guest pass privilege (2 passes per month)'
    ],
    isActive: true,
  },
  {
    _id: 'plan-yearly',
    name: 'Iron District Elite Yearly',
    duration: '12 Months',
    price: 19999,
    originalPrice: 29999,
    popular: false,
    onlinePaymentSupported: true,
    description: 'The ultimate year-round dedication with VIP perks, priority trainer booking, and gear.',
    features: [
      'VIP all-inclusive access 365 days a year',
      '8 One-on-one personal training master sessions',
      'Complimentary Iron District Gym Duffel & Shaker kit',
      '20% Lifetime discount on store supplements',
      'Free membership freeze privilege (up to 45 days)'
    ],
    isActive: true,
  }
];

export const getMemberships = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const plans = await Membership.find({ isActive: true });
      res.json(plans);
    } else {
      res.json(inMemoryMemberships);
    }
  } catch (error) {
    next(error);
  }
};

export const createMembership = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const plan = await Membership.create(req.body);
      res.status(201).json(plan);
    } else {
      const plan = {
        _id: `plan_${Date.now()}`,
        ...req.body,
        isActive: true,
      };
      inMemoryMemberships.push(plan);
      res.status(201).json(plan);
    }
  } catch (error) {
    next(error);
  }
};

export const updateMembership = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getDbStatus()) {
      const plan = await Membership.findByIdAndUpdate(id, req.body, { new: true });
      res.json(plan);
    } else {
      const index = inMemoryMemberships.findIndex((p) => p._id === id);
      if (index === -1) return res.status(404).json({ message: 'Plan not found' });
      inMemoryMemberships[index] = { ...inMemoryMemberships[index], ...req.body };
      res.json(inMemoryMemberships[index]);
    }
  } catch (error) {
    next(error);
  }
};

export const deleteMembership = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getDbStatus()) {
      await Membership.findByIdAndDelete(id);
      res.json({ success: true, message: 'Plan removed' });
    } else {
      inMemoryMemberships = inMemoryMemberships.filter((p) => p._id !== id);
      res.json({ success: true, message: 'Plan removed' });
    }
  } catch (error) {
    next(error);
  }
};

