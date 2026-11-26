import Product from '../models/Product.js';
import { getDbStatus } from '../config/db.js';

// Default authentic mock products memory store for initial runs
export let inMemoryProducts = [
  {
    _id: 'prod-1',
    name: 'Iron District 100% Pure Whey Isolate',
    slug: 'iron-district-100-whey-isolate',
    brand: 'Iron District Nutrition',
    category: 'Whey Protein',
    price: 4999,
    discountPrice: 3899,
    stock: 45,
    rating: 4.9,
    numReviews: 84,
    images: ['https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80'],
    variants: [
      { name: 'Double Rich Chocolate (2kg)', price: 3899, inStock: true },
      { name: 'Cafe Mocha (2kg)', price: 3899, inStock: true }
    ],
    description: 'Micro-filtered whey isolate delivering 27g of pure, fast-absorbing protein per scoop with zero added sugars.',
    ingredients: 'Cross-Flow Microfiltered Whey Protein Isolate, Cocoa Powder, Sunflower Lecithin, Digestive Enzymes.',
    nutritionalInformation: [
      { nutrient: 'Energy', amount: '120 kcal' },
      { nutrient: 'Protein', amount: '27 g' },
      { nutrient: 'Carbohydrates', amount: '0.8 g' },
      { nutrient: 'Total Fat', amount: '0.5 g' }
    ],
    isActive: true,
  },
  {
    _id: 'prod-2',
    name: 'Creapure Micronized Creatine Monohydrate',
    slug: 'creapure-micronized-creatine-monohydrate',
    brand: 'Iron District Labs',
    category: 'Creatine',
    price: 1599,
    discountPrice: 1199,
    stock: 80,
    rating: 4.95,
    numReviews: 120,
    images: ['https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=800&q=80'],
    variants: [
      { name: 'Unflavored (250g)', price: 1199, inStock: true },
      { name: 'Unflavored (500g)', price: 1999, inStock: true }
    ],
    description: '100% German Creapure pharmaceutical grade micronized creatine monohydrate to enhance muscular ATP.',
    ingredients: '100% Micronized Creatine Monohydrate (Creapure®).',
    nutritionalInformation: [
      { nutrient: 'Creatine Monohydrate', amount: '3,000 mg' },
      { nutrient: 'Calories', amount: '0 kcal' }
    ],
    isActive: true,
  },
  {
    _id: 'prod-3',
    name: 'Alpha Surge High-Stim Pre-Workout',
    slug: 'alpha-surge-high-stim-pre-workout',
    brand: 'Alpha Surge Labs',
    category: 'Pre-workout',
    price: 2699,
    discountPrice: 2099,
    stock: 35,
    rating: 4.8,
    numReviews: 62,
    images: ['https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=800&q=80'],
    variants: [
      { name: 'Sour Blue Raspberry', price: 2099, inStock: true }
    ],
    description: 'Clinical strength pre-workout formula engineered for intense laser focus and nitric oxide pumps.',
    ingredients: 'L-Citrulline Malate, Beta-Alanine, Betaine Anhydrous, Caffeine Anhydrous, Alpha-GPC.',
    nutritionalInformation: [
      { nutrient: 'Citrulline Malate', amount: '6,000 mg' },
      { nutrient: 'Beta-Alanine', amount: '3,200 mg' },
      { nutrient: 'Caffeine Total', amount: '350 mg' }
    ],
    isActive: true,
  },
  {
    _id: 'prod-4',
    name: 'District Fuel High-Calorie Mass Gainer',
    slug: 'district-fuel-mass-gainer',
    brand: 'Iron District Nutrition',
    category: 'Mass Gainer',
    price: 4299,
    discountPrice: 3299,
    stock: 28,
    rating: 4.7,
    numReviews: 43,
    images: ['https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80'],
    variants: [
      { name: 'Rich Chocolate Fudge (3kg)', price: 3299, inStock: true }
    ],
    description: 'Designed specifically for hardgainers needing clean calories. Supplies 60g multi-stage protein and 250g complex carbohydrates.',
    ingredients: 'Complex Carb Blend, Protein Blend, MCT Powder, Cocoa Powder, Stevia.',
    nutritionalInformation: [
      { nutrient: 'Energy', amount: '1,250 kcal' },
      { nutrient: 'Protein', amount: '60 g' },
      { nutrient: 'Carbohydrates', amount: '252 g' }
    ],
    isActive: true,
  },
  {
    _id: 'prod-5',
    name: 'Crispy High-Protein Bars (Box of 12)',
    slug: 'crispy-protein-bars-box-12',
    brand: 'Iron Crunch',
    category: 'Protein Bars',
    price: 1999,
    discountPrice: 1599,
    stock: 60,
    rating: 4.85,
    numReviews: 54,
    images: ['https://images.unsplash.com/photo-1622484216802-0e9e425e4c02?auto=format&fit=crop&w=800&q=80'],
    variants: [
      { name: 'Peanut Butter Crunch (12 x 65g)', price: 1599, inStock: true }
    ],
    description: 'Triple-layered gourmet protein snack with real roasted peanuts, soft nougat center, and crunchy crisps.',
    ingredients: 'Protein Blend, Dark Chocolate Coating, Isomalto-Oligosaccharides, Peanuts, Sea Salt.',
    nutritionalInformation: [
      { nutrient: 'Energy', amount: '220 kcal' },
      { nutrient: 'Protein', amount: '21 g' },
      { nutrient: 'Sugars', amount: '1.5 g' }
    ],
    isActive: true,
  },
  {
    _id: 'prod-6',
    name: 'Heavy Duty Padded Barbell Lifting Straps',
    slug: 'heavy-duty-padded-lifting-straps',
    brand: 'Iron District Gear',
    category: 'Gym Accessories',
    price: 899,
    discountPrice: 599,
    stock: 95,
    rating: 4.9,
    numReviews: 110,
    images: ['https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80'],
    variants: [
      { name: 'Stealth Matte Black', price: 599, inStock: true }
    ],
    description: 'Heavy duty military-grade cotton webbing with 5mm neoprene wrist padding.',
    ingredients: 'Heavy-duty cotton, reinforced double cross-stitching, neoprene cushion.',
    nutritionalInformation: [],
    isActive: true,
  }
];

// @desc    Get all products with filtering, search, and pagination
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res, next) => {
  try {
    const { category, brand, search, sort, limit = 20, page = 1 } = req.query;

    if (getDbStatus()) {
      const query = { isActive: true };

      if (category && category !== 'All Products') {
        query.category = category;
      }
      if (brand && brand !== 'All Brands') {
        query.brand = brand;
      }
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { brand: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ];
      }

      let sortOptions = {};
      if (sort === 'price-low') sortOptions = { discountPrice: 1, price: 1 };
      else if (sort === 'price-high') sortOptions = { discountPrice: -1, price: -1 };
      else if (sort === 'rating') sortOptions = { rating: -1 };
      else sortOptions = { createdAt: -1 };

      const total = await Product.countDocuments(query);
      const products = await Product.find(query)
        .sort(sortOptions)
        .limit(Number(limit))
        .skip((Number(page) - 1) * Number(limit));

      return res.json({
        success: true,
        count: products.length,
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
        products,
      });
    } else {
      // In-memory query
      let filtered = inMemoryProducts.filter((p) => p.isActive !== false);

      if (category && category !== 'All Products') {
        filtered = filtered.filter((p) => p.category === category);
      }
      if (brand && brand !== 'All Brands') {
        filtered = filtered.filter((p) => p.brand === brand);
      }
      if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter((p) =>
          p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
        );
      }

      return res.json({
        success: true,
        count: filtered.length,
        total: filtered.length,
        page: 1,
        pages: 1,
        products: filtered,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by ID or Slug
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      let product;
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        product = await Product.findById(id);
      } else {
        product = await Product.findOne({ slug: id });
      }

      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.json(product);
    } else {
      const product = inMemoryProducts.find((p) => p._id === id || p.slug === id);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.json(product);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const product = await Product.create(req.body);
      return res.status(201).json({ success: true, product });
    } else {
      const newProd = {
        _id: `prod_${Date.now()}`,
        ...req.body,
        slug: req.body.name.toLowerCase().replace(/\s+/g, '-'),
        createdAt: new Date().toISOString(),
      };
      inMemoryProducts.unshift(newProd);
      return res.status(201).json({ success: true, product: newProd });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      const product = await Product.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.json({ success: true, product });
    } else {
      const index = inMemoryProducts.findIndex((p) => p._id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      inMemoryProducts[index] = { ...inMemoryProducts[index], ...req.body };
      return res.json({ success: true, product: inMemoryProducts[index] });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      await Product.findByIdAndDelete(id);
      return res.json({ success: true, message: 'Product deleted' });
    } else {
      inMemoryProducts = inMemoryProducts.filter((p) => p._id !== id);
      return res.json({ success: true, message: 'Product deleted' });
    }
  } catch (error) {
    next(error);
  }
};

