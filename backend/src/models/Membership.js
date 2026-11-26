import mongoose from 'mongoose';

const membershipSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Membership plan name is required'],
      trim: true,
    },
    duration: {
      type: String,
      required: [true, 'Duration description is required (e.g., 1 Month, 12 Months)'],
    },
    price: {
      type: Number,
      required: [true, 'Membership price is required'],
      min: 0,
    },
    originalPrice: {
      type: Number,
      min: 0,
    },
    popular: {
      type: Boolean,
      default: false,
    },
    onlinePaymentSupported: {
      type: Boolean,
      default: true,
    },
    description: {
      type: String,
      default: '',
    },
    features: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Membership = mongoose.model('Membership', membershipSchema);
export default Membership;

