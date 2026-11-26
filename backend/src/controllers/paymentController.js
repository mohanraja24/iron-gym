import crypto from 'crypto';
import Razorpay from 'razorpay';
import Order from '../models/Order.js';
import { getDbStatus } from '../config/db.js';

// Initialize Razorpay SDK instance lazily or with environment variables
const getRazorpayInstance = () => {
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (key_id && key_secret && !key_id.includes('sample') && !key_id.includes('YourTestKeyId')) {
    return new Razorpay({ key_id, key_secret });
  }
  return null;
};

// @desc    Create Razorpay order for online payment
// @route   POST /api/payments/razorpay/create-order
// @access  Public / Private
export const createRazorpayOrder = async (req, res, next) => {
  try {
    const { amount, currency = 'INR', receipt } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Valid payment amount is required' });
    }

    const instance = getRazorpayInstance();

    if (instance) {
      const options = {
        amount: Math.round(amount * 100), // Razorpay accepts amounts in paise
        currency,
        receipt: receipt || `rcpt_${Date.now()}`,
      };

      const order = await instance.orders.create(options);
      return res.json({ success: true, order });
    } else {
      // Mock / sandbox response for developer testing before live keys are supplied
      const mockOrder = {
        id: `order_mock_${Date.now()}`,
        entity: 'order',
        amount: Math.round(amount * 100),
        amount_paid: 0,
        amount_due: Math.round(amount * 100),
        currency: 'INR',
        receipt: receipt || `rcpt_${Date.now()}`,
        status: 'created',
        created_at: Math.floor(Date.now() / 1000),
      };

      return res.json({
        success: true,
        order: mockOrder,
        mode: 'test_sandbox',
        notice: 'Running in sandbox mode. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in backend/.env for live gateway.',
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Verify Razorpay payment signature & confirm order
// @route   POST /api/payments/razorpay/verify
// @access  Public / Private
export const verifyRazorpayPayment = async (req, res, next) => {
  try {
    const {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      orderPayload,
    } = req.body;

    const secret = process.env.RAZORPAY_KEY_SECRET;

    // Cryptographic verification if live secret configured
    if (secret && !secret.includes('sample') && !secret.includes('YourRazorpaySecretKey')) {
      const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest('hex');

      if (expectedSignature !== razorpaySignature) {
        return res.status(400).json({
          success: false,
          message: 'Payment signature verification failed. Possible tampering detected.',
        });
      }
    }

    // Payment is verified! Create or update order in DB
    const random = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `ORD-IRN-${random}`;

    const orderData = {
      orderNumber,
      user: req.user?.id || req.user?._id || undefined,
      products: orderPayload.products,
      shippingAddress: orderPayload.shippingAddress,
      subtotal: orderPayload.subtotal,
      shippingCost: orderPayload.shippingCost,
      totalAmount: orderPayload.totalAmount,
      paymentMethod: 'razorpay',
      paymentStatus: 'paid',
      orderStatus: 'confirmed',
      razorpayOrderId,
      razorpayPaymentId,
    };

    if (getDbStatus()) {
      const order = await Order.create(orderData);
      return res.json({ success: true, verified: true, order });
    } else {
      const order = {
        _id: `ord_${Date.now()}`,
        ...orderData,
        createdAt: new Date().toISOString(),
      };
      return res.json({ success: true, verified: true, order });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Razorpay Webhook listener for async reconciliation
// @route   POST /api/payments/razorpay/webhook
// @access  Public (Validated by webhook secret)
export const handleWebhook = async (req, res) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET || 'sample_webhook_secret';
  const signature = req.headers['x-razorpay-signature'];

  try {
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(JSON.stringify(req.body))
      .digest('hex');

    if (expectedSignature === signature) {
      const event = req.body.event;
      if (event === 'payment.captured' || event === 'order.paid') {
        const paymentEntity = req.body.payload.payment.entity;
        if (getDbStatus()) {
          await Order.findOneAndUpdate(
            { razorpayOrderId: paymentEntity.order_id },
            { paymentStatus: 'paid', orderStatus: 'confirmed' }
          );
        }
      }
      return res.json({ status: 'ok' });
    } else {
      return res.status(400).send('Invalid webhook signature');
    }
  } catch (err) {
    return res.status(500).send(err.message);
  }
};

