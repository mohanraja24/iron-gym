import express from 'express';
import {
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus,
} from '../controllers/enquiryController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .post(createEnquiry)
  .get(protect, authorize('admin'), getEnquiries);

router.route('/:id')
  .put(protect, authorize('admin'), updateEnquiryStatus);

export default router;

