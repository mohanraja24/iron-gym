import express from 'express';
import {
  createRazorpayOrder,
  verifyRazorpayPayment,
  handleWebhook,
} from '../controllers/paymentController.js';

const router = express.Router();

router.post('/razorpay/create-order', createRazorpayOrder);
router.post('/razorpay/verify', verifyRazorpayPayment);
router.post('/razorpay/webhook', express.raw({ type: 'application/json' }), handleWebhook);

export default router;

