import express from 'express';
import {
  getMemberships,
  createMembership,
  updateMembership,
  deleteMembership,
} from '../controllers/membershipController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getMemberships)
  .post(protect, authorize('admin'), createMembership);

router.route('/:id')
  .put(protect, authorize('admin'), updateMembership)
  .delete(protect, authorize('admin'), deleteMembership);

export default router;

