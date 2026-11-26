import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import User from '../models/User.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Membership from '../models/Membership.js';
import Order from '../models/Order.js';
import Enquiry from '../models/Enquiry.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../../.env') });

const seedDatabase = async () => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/irondistrict';

  try {
    console.log(`\nConnecting to MongoDB for seeding: ${mongoURI}...`);
    await mongoose.connect(mongoURI);
    console.log('Connected! Purging stale collections...');

    await User.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await Membership.deleteMany();
    await Order.deleteMany();
    await Enquiry.deleteMany();

    console.log('Old records purged. Inserting seed data...');

    // 1. Seed Users (Admin & Customer)
    const adminPasswordHash = await User.hashPassword('admin123');
    const customerPasswordHash = await User.hashPassword('athlete123');

    const adminUser = await User.create({
      name: 'Head Coach / Admin',
      email: 'admin@irondistrict.com',
      phone: '+91 98765 00000',
      passwordHash: adminPasswordHash,
      role: 'admin',
      address: {
        street: 'District Headquarters, Gym Boulevard',
        city: 'Central City',
        state: 'Delhi',
        pincode: '110001',
      },
    });

    const athleteUser = await User.create({
      name: 'Rohan Sharma',
      email: 'athlete@irondistrict.com',
      phone: '+91 98765 43210',
      passwordHash: customerPasswordHash,
      role: 'customer',
      address: {
        street: 'Flat 402, Skyline Residency',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
      },
    });

    console.log('✓ Users seeded (admin@irondistrict.com & athlete@irondistrict.com)');

    // 2. Seed Categories
    const categoriesData = [
      { name: 'Whey Protein', slug: 'whey-protein', description: 'Fast-digesting muscle recovery proteins' },
      { name: 'Creatine', slug: 'creatine', description: 'ATP cellular energy and power output' },
      { name: 'Pre-workout', slug: 'pre-workout', description: 'High-stim nitric oxide and focus formulas' },
      { name: 'Mass Gainer', slug: 'mass-gainer', description: 'Clean caloric complexes for muscular mass' },
      { name: 'Protein Bars', slug: 'protein-bars', description: 'On-the-go high protein gourmet bars' },
      { name: 'Vitamins and Supplements', slug: 'vitamins-and-supplements', description: 'Micronutrients, zinc, magnesium and omega' },
      { name: 'Gym Accessories', slug: 'gym-accessories', description: 'Lifting straps, wraps, and belts' },
      { name: 'Shakers and Bottles', slug: 'shakers-and-bottles', description: 'Stainless steel and leakproof shaker bottles' },
    ];
    const categories = await Category.insertMany(categoriesData);
    console.log(`✓ ${categories.length} Categories seeded`);

    // 3. Seed Products
    const productsData = [
      {
        name: 'Iron District 100% Pure Whey Isolate',
        slug: 'iron-district-100-whey-isolate',
        brand: 'Iron District Nutrition',
        category: 'Whey Protein',
        price: 4999,
        discountPrice: 3899,
        stock: 45,
        rating: 4.9,
        numReviews: 84,
        images: [
          'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=800&q=80'
        ],
        variants: [
          { name: 'Double Rich Chocolate (2kg)', price: 3899, inStock: true },
          { name: 'Cafe Mocha (2kg)', price: 3899, inStock: true },
          { name: 'Vanilla Bean (1kg)', price: 2199, inStock: true }
        ],
        description: 'Micro-filtered whey isolate delivering 27g of pure, fast-absorbing protein per scoop with zero added sugars, less than 1g of carbs, and packed with 6.2g of naturally occurring BCAAs.',
        ingredients: 'Cross-Flow Microfiltered Whey Protein Isolate, Cocoa Powder, Natural and Artificial Flavors, Sunflower Lecithin, Xanthan Gum, Sucralose, Digestive Enzyme Blend.',
        nutritionalInformation: [
          { nutrient: 'Energy', amount: '120 kcal' },
          { nutrient: 'Protein', amount: '27 g' },
          { nutrient: 'Carbohydrates', amount: '0.8 g' },
          { nutrient: 'Total Fat', amount: '0.5 g' },
          { nutrient: 'Cholesterol', amount: '5 mg' },
          { nutrient: 'Sodium', amount: '130 mg' }
        ],
        usage: 'Mix 1 scoop with 250-300ml of cold water or skimmed milk. Consume immediately post-workout or in the morning.',
        isActive: true,
      },
      {
        name: 'Creapure Micronized Creatine Monohydrate',
        slug: 'creapure-micronized-creatine-monohydrate',
        brand: 'Iron District Labs',
        category: 'Creatine',
        price: 1599,
        discountPrice: 1199,
        stock: 80,
        rating: 4.95,
        numReviews: 120,
        images: [
          'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=800&q=80'
        ],
        variants: [
          { name: 'Unflavored (250g / 83 Servings)', price: 1199, inStock: true },
          { name: 'Unflavored (500g / 166 Servings)', price: 1999, inStock: true }
        ],
        description: '100% German Creapure pharmaceutical grade micronized creatine monohydrate. Unrivaled purity to enhance muscular ATP regeneration, power output, and cell volumization.',
        ingredients: '100% Micronized Creatine Monohydrate (Creapure®). Zero additives, fillers, or sweeteners.',
        nutritionalInformation: [
          { nutrient: 'Creatine Monohydrate', amount: '3,000 mg' },
          { nutrient: 'Calories', amount: '0 kcal' }
        ],
        usage: 'Take 1 level scoop (3g) daily mixed with water or your post-workout protein shake. No loading phase required.',
        isActive: true,
      },
      {
        name: 'Alpha Surge High-Stim Pre-Workout',
        slug: 'alpha-surge-high-stim-pre-workout',
        brand: 'Alpha Surge Labs',
        category: 'Pre-workout',
        price: 2699,
        discountPrice: 2099,
        stock: 35,
        rating: 4.8,
        numReviews: 62,
        images: [
          'https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=800&q=80'
        ],
        variants: [
          { name: 'Sour Blue Raspberry (30 Servings)', price: 2099, inStock: true },
          { name: 'Electric Fruit Punch (30 Servings)', price: 2099, inStock: true }
        ],
        description: 'Clinical strength pre-workout formula engineered for intense laser focus, massive nitric oxide pumps, and relentless muscular endurance.',
        ingredients: 'L-Citrulline Malate, Beta-Alanine, Betaine Anhydrous, L-Tyrosine, Caffeine Anhydrous, Alpha-GPC 50%, Huperzine A.',
        nutritionalInformation: [
          { nutrient: 'Citrulline Malate', amount: '6,000 mg' },
          { nutrient: 'Beta-Alanine', amount: '3,200 mg' },
          { nutrient: 'Caffeine Total', amount: '350 mg' }
        ],
        usage: 'Assess tolerance with 1/2 scoop. Advanced athletes mix 1 scoop with 250ml cold water 20-30 minutes before training.',
        isActive: true,
      },
      {
        name: 'District Fuel High-Calorie Mass Gainer',
        slug: 'district-fuel-mass-gainer',
        brand: 'Iron District Nutrition',
        category: 'Mass Gainer',
        price: 4299,
        discountPrice: 3299,
        stock: 28,
        rating: 4.7,
        numReviews: 43,
        images: [
          'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80'
        ],
        variants: [
          { name: 'Rich Chocolate Fudge (3kg)', price: 3299, inStock: true }
        ],
        description: 'Designed specifically for hardgainers needing clean calories. Supplies 60g multi-stage protein and 250g complex carbohydrates from whole oats and sweet potato starch.',
        ingredients: 'Complex Carb Blend (Whole Oats, Sweet Potato Powder), Protein Blend (Whey Concentrate, Casein), MCT Powder.',
        nutritionalInformation: [
          { nutrient: 'Energy', amount: '1,250 kcal' },
          { nutrient: 'Protein', amount: '60 g' },
          { nutrient: 'Carbohydrates', amount: '252 g' }
        ],
        usage: 'Blend 2 scoops with 500ml of whole milk or water between meals.',
        isActive: true,
      },
      {
        name: 'Crispy High-Protein Bars (Box of 12)',
        slug: 'crispy-protein-bars-box-12',
        brand: 'Iron Crunch',
        category: 'Protein Bars',
        price: 1999,
        discountPrice: 1599,
        stock: 60,
        rating: 4.85,
        numReviews: 54,
        images: [
          'https://images.unsplash.com/photo-1622484216802-0e9e425e4c02?auto=format&fit=crop&w=800&q=80'
        ],
        variants: [
          { name: 'Peanut Butter Crunch (12 x 65g)', price: 1599, inStock: true }
        ],
        description: 'Triple-layered gourmet protein snack with real roasted peanuts, soft nougat center, and crunchy crisps. 21g protein, under 2g sugar.',
        ingredients: 'Protein Blend (Milk Protein Isolate, Whey Protein Isolate), Dark Chocolate Coating, Peanuts, Sea Salt.',
        nutritionalInformation: [
          { nutrient: 'Energy', amount: '220 kcal' },
          { nutrient: 'Protein', amount: '21 g' },
          { nutrient: 'Sugars', amount: '1.5 g' }
        ],
        usage: 'Convenient on-the-go snack or pre-workout energy boost.',
        isActive: true,
      },
      {
        name: 'Heavy Duty Padded Barbell Lifting Straps',
        slug: 'heavy-duty-padded-lifting-straps',
        brand: 'Iron District Gear',
        category: 'Gym Accessories',
        price: 899,
        discountPrice: 599,
        stock: 95,
        rating: 4.9,
        numReviews: 110,
        images: [
          'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80'
        ],
        variants: [
          { name: 'Stealth Matte Black', price: 599, inStock: true }
        ],
        description: 'Heavy duty military-grade cotton webbing with 5mm neoprene wrist padding. Tested up to 450 KG.',
        ingredients: 'Heavy-duty cotton, reinforced double cross-stitching, neoprene cushion.',
        nutritionalInformation: [],
        usage: 'Wrap tightly around barbells or dumbbells to eliminate grip fatigue.',
        isActive: true,
      }
    ];
    const products = await Product.insertMany(productsData);
    console.log(`✓ ${products.length} Products seeded`);

    // 4. Seed Memberships
    const memberships = await Membership.insertMany([
      {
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
      },
      {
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
      },
      {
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
      },
      {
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
      }
    ]);
    console.log(`✓ ${memberships.length} Membership tiers seeded`);

    // 5. Seed Initial Orders
    await Order.create({
      orderNumber: 'ORD-IRN-9024',
      user: athleteUser._id,
      products: [
        {
          product: products[0]._id,
          name: products[0].name,
          variant: 'Double Rich Chocolate (2kg)',
          price: 3899,
          quantity: 1,
          image: products[0].images[0],
        }
      ],
      shippingAddress: {
        fullName: athleteUser.name,
        phone: athleteUser.phone,
        address: athleteUser.address.street,
        city: athleteUser.address.city,
        state: athleteUser.address.state,
        pincode: athleteUser.address.pincode,
      },
      subtotal: 3899,
      shippingCost: 0,
      totalAmount: 3899,
      paymentMethod: 'razorpay',
      paymentStatus: 'paid',
      orderStatus: 'confirmed',
      razorpayOrderId: 'order_test_1001',
      razorpayPaymentId: 'pay_test_1001',
    });
    console.log('✓ Initial customer order seeded');

    // 6. Seed Inquiries
    await Enquiry.insertMany([
      {
        name: 'Rohan Mehra',
        email: 'rohan.m@gmail.com',
        phone: '+91 98111 22334',
        subject: 'Program Enquiry: Power & Strength Training',
        message: 'Looking for morning batch timings around 6:30 AM for powerlifting guidance.',
        status: 'pending',
      },
      {
        name: 'Priya Sundaram',
        email: 'priya.s@yahoo.com',
        phone: '+91 98222 33445',
        subject: 'Membership Enrollment: Semi-Annual Pro',
        message: 'Can I pay quarterly in installments for the Semi-Annual plan?',
        status: 'contacted',
      }
    ]);
    console.log('✓ Initial enquiries seeded');

    console.log('\n======================================================');
    console.log('🎉 SEEDING COMPLETED SUCCESSFULLY!');
    console.log('======================================================\n');
    process.exit(0);
  } catch (error) {
    console.error('Seeding Error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
