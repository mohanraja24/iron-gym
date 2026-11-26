import Enquiry from '../models/Enquiry.js';
import { getDbStatus } from '../config/db.js';

let inMemoryEnquiries = [
  {
    _id: 'enq-1',
    name: 'Rohan Mehra',
    email: 'rohan.m@gmail.com',
    phone: '+91 98111 22334',
    subject: 'Program Enquiry: Power & Strength Training',
    message: 'Looking for morning batch timings around 6:30 AM for powerlifting guidance.',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'enq-2',
    name: 'Priya Sundaram',
    email: 'priya.s@yahoo.com',
    phone: '+91 98222 33445',
    subject: 'Membership Enrollment: Semi-Annual Pro',
    message: 'Can I pay quarterly in installments for the Semi-Annual plan?',
    status: 'contacted',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  }
];

export const createEnquiry = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !phone || !message) {
      return res.status(400).json({ success: false, message: 'Name, phone, and message are required' });
    }

    if (getDbStatus()) {
      const enquiry = await Enquiry.create({ name, email, phone, subject, message });
      res.status(201).json({ success: true, enquiry });
    } else {
      const enquiry = {
        _id: `enq_${Date.now()}`,
        name,
        email,
        phone,
        subject: subject || 'General Enquiry',
        message,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      inMemoryEnquiries.unshift(enquiry);
      res.status(201).json({ success: true, enquiry });
    }
  } catch (error) {
    next(error);
  }
};

export const getEnquiries = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const enquiries = await Enquiry.find().sort({ createdAt: -1 });
      res.json(enquiries);
    } else {
      res.json(inMemoryEnquiries);
    }
  } catch (error) {
    next(error);
  }
};

export const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (getDbStatus()) {
      const enquiry = await Enquiry.findByIdAndUpdate(id, { status }, { new: true });
      res.json(enquiry);
    } else {
      const index = inMemoryEnquiries.findIndex((e) => e._id === id);
      if (index === -1) return res.status(404).json({ message: 'Enquiry not found' });
      inMemoryEnquiries[index].status = status;
      res.json(inMemoryEnquiries[index]);
    }
  } catch (error) {
    next(error);
  }
};

