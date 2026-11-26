import express from 'express';
import { getCart, addItem, removeItem } from '../controllers/cartController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getCart);

router.route('/items')
  .post(addItem);

router.route('/items/:productId')
  .delete(removeItem);

export default router;

