// Authentic Gym & Supplement Catalog for Iron District

export const mockPrograms = [
  {
    id: 'strength-training',
    name: 'Power & Strength Training',
    category: 'Strength Training',
    tagline: 'Forge unyielding raw power with compound lifts.',
    duration: '12 Weeks Progressive Cycle',
    level: 'Intermediate to Advanced',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    description: 'A heavy barbell-focused protocol designed to build maximum neuromuscular recruitment, barbell mechanics, and raw power output across Squat, Bench, Deadlift, and Overhead Press.',
    benefits: [
      'Significant increase in 1RM across big three compound lifts',
      'Dense muscular hypertrophy and connective tissue resilience',
      'Personalized velocity-based load progression templates',
      'Dedicated power rack, calibrated steel plates, and chalk station access'
    ],
    features: ['Bi-weekly form analysis', 'Powerlifting programming app', 'Mobility routine included']
  },
  {
    id: 'muscle-building',
    name: 'Hypertrophy & Bodybuilding',
    category: 'Muscle Building',
    tagline: 'Maximize muscle fiber recruitment and aesthetic symmetry.',
    duration: '16 Weeks Hypertrophy Block',
    level: 'All Levels',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80',
    description: 'Targeted volume training focusing on mechanical tension, metabolic stress, and muscle damage. Designed for balanced physique development, aesthetic symmetry, and vascularity.',
    benefits: [
      'Targeted muscle group prioritization splits (Push/Pull/Legs)',
      'Time-under-tension and drop-set intensification protocols',
      'Plate-loaded ISO-lateral machine training',
      'Customized macronutrient tracking guidance'
    ],
    features: ['Body composition DXA scan discount', 'Posing room access', 'Nutrition guidelines']
  },
  {
    id: 'weight-loss',
    name: 'Metabolic Conditioning & Fat Loss',
    category: 'Weight Loss',
    tagline: 'Torch body fat while preserving lean muscle mass.',
    duration: '8 Weeks Shred Cycle',
    level: 'Beginner to Intermediate',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    description: 'High-density circuit protocols, kettlebell complexes, sled pushes, and rowing intervals optimized to ignite your metabolic rate for post-exercise oxygen consumption (EPOC).',
    benefits: [
      'Sustained caloric deficit without burning lean muscle tissue',
      'High calorie expenditure during and 36 hours post-workout',
      'Heart rate monitor zones optimization',
      'Weekly body composition check-ins'
    ],
    features: ['Heart-rate zone monitoring', 'Custom fat-loss meal plans', 'Progressive cardio pacing']
  },
  {
    id: 'personal-training',
    name: '1-on-1 Elite Coaching',
    category: 'Personal Training',
    tagline: 'Dedicated personal mentorship with certified masters.',
    duration: 'Custom Duration',
    level: 'All Levels',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80',
    description: 'Direct 1-on-1 coaching customized completely to your biometric baseline, lifestyle, injury history, and athletic aspirations. Every repetition is scrutinized and coached.',
    benefits: [
      '100% individual coach attention and technique correction',
      'Custom periodized programming adapted to your busy schedule',
      'Real-time nutritional coaching and supplement timing',
      'Injury rehabilitation and postural alignment protocols'
    ],
    features: ['Direct WhatsApp coach access', 'Form video breakdown', 'Flexibility assessment']
  },
  {
    id: 'functional-training',
    name: 'Athletic Functional Performance',
    category: 'Functional Training',
    tagline: 'Move with explosiveness, agility, and durability.',
    duration: '10 Weeks Kinetic Cycle',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1200&q=80',
    description: 'Unleash multi-planar athleticism using battle ropes, sandbags, plyometric boxes, sprint tracks, and gymnastic rings to develop functional real-world conditioning.',
    benefits: [
      'Explosive triple extension and rotational power',
      'Joint stability, deceleration mechanics, and injury resilience',
      'Enhanced cardiovascular endurance and lung capacity',
      'Access to 40-meter indoor turf and sled track'
    ],
    features: ['Sprint gate timing', 'Agility ladder drills', 'Kettlebell certification']
  },
  {
    id: 'cardio-conditioning',
    name: 'Endurance & Cardio Zone',
    category: 'Cardio',
    tagline: 'Build superior aerobic stamina and cardiac output.',
    duration: 'Ongoing',
    level: 'All Levels',
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80',
    description: 'State-of-the-art cardiovascular suite featuring curved motorless treadmills, Concept2 RowErgs, SkiErgs, and Echo air bikes to push your V02 max to peak limits.',
    benefits: [
      'Low-impact high-output aerobic development',
      'Reduced resting heart rate and enhanced vascular health',
      'Integrated Bluetooth telemetry tracking on all consoles',
      'Specialized recovery sauna sessions included'
    ],
    features: ['Concept2 PM5 monitors', 'Heart rate sync', 'Sauna recovery sessions']
  }
];

export const mockMemberships = [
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
      'Access during regular operating hours',
      'Free high-speed Wi-Fi & water station'
    ]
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
      'Customized 12-week workout template',
      '10% Discount on all supplements at the Iron Store',
      'Free locker rental during workout sessions'
    ]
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
      'Dedicated locker option available',
      'Guest pass privilege (2 passes per month)'
    ]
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
      'Unlimited Finnish sauna & cold therapy showers',
      'Free membership freeze privilege (up to 45 days)',
      'Priority registration for gym workshops and powerlifting meets'
    ]
  }
];

export const mockProducts = [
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
    specifications: {
      'Serving Size': '32g (1 Rounded Scoop)',
      'Servings Per Container': '62 Servings',
      'Protein Per Serving': '27 Grams',
      'BCAAs': '6.2 Grams',
      'Added Sugar': '0g'
    },
    ingredients: 'Cross-Flow Microfiltered Whey Protein Isolate, Cocoa Powder (Processed with Alkali), Natural and Artificial Flavors, Sunflower Lecithin, Xanthan Gum, Sucralose, Digestive Enzyme Blend (Protease, Lactase).',
    nutritionalInformation: [
      { nutrient: 'Energy', amount: '120 kcal' },
      { nutrient: 'Protein', amount: '27 g' },
      { nutrient: 'Carbohydrates', amount: '0.8 g' },
      { nutrient: 'Total Fat', amount: '0.5 g' },
      { nutrient: 'Cholesterol', amount: '5 mg' },
      { nutrient: 'Sodium', amount: '130 mg' }
    ],
    usage: 'Mix 1 scoop with 250-300ml of cold water or skimmed milk. Consume immediately post-workout or in the morning for optimal protein synthesis.'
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
    images: [
      'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { name: 'Unflavored (250g / 83 Servings)', price: 1199, inStock: true },
      { name: 'Unflavored (500g / 166 Servings)', price: 1999, inStock: true }
    ],
    description: '100% German Creapure pharmaceutical grade micronized creatine monohydrate. Unrivaled purity to enhance muscular ATP regeneration, power output, and cell volumization.',
    specifications: {
      'Purity': '99.99% Creapure German Sourced',
      'Particle Size': '200 Mesh Micronized',
      'Servings': '83 Servings (3g Scoop)'
    },
    ingredients: '100% Micronized Creatine Monohydrate (Creapure®). Zero additives, fillers, or sweeteners.',
    nutritionalInformation: [
      { nutrient: 'Creatine Monohydrate', amount: '3,000 mg' },
      { nutrient: 'Calories', amount: '0 kcal' },
      { nutrient: 'Carbohydrates', amount: '0 g' }
    ],
    usage: 'Take 1 level scoop (3g) daily mixed with water, fruit juice, or your post-workout protein shake. No loading phase required.'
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
    images: [
      'https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { name: 'Sour Blue Raspberry (30 Servings)', price: 2099, inStock: true },
      { name: 'Electric Fruit Punch (30 Servings)', price: 2099, inStock: true }
    ],
    description: 'Clinical strength pre-workout formula engineered for intense laser focus, massive nitric oxide pumps, and relentless muscular endurance during heavy sessions.',
    specifications: {
      'L-Citrulline Malate': '6,000 mg (2:1 Ratio)',
      'Beta Alanine': '3,200 mg',
      'Anhydrous Caffeine': '350 mg',
      'L-Tyrosine': '1,000 mg'
    },
    ingredients: 'L-Citrulline Malate, Beta-Alanine, Betaine Anhydrous, L-Tyrosine, Caffeine Anhydrous, Alpha-GPC 50%, Huperzine A, Natural Flavors, Citric Acid, Sucralose.',
    nutritionalInformation: [
      { nutrient: 'Citrulline Malate', amount: '6,000 mg' },
      { nutrient: 'Beta-Alanine', amount: '3,200 mg' },
      { nutrient: 'Caffeine Total', amount: '350 mg' },
      { nutrient: 'Sodium', amount: '120 mg' }
    ],
    usage: 'Assess tolerance with 1/2 scoop. Advanced athletes mix 1 scoop with 250ml cold water 20-30 minutes before training. Do not exceed 1 scoop in 24 hours.'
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
    images: [
      'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { name: 'Rich Chocolate Fudge (3kg)', price: 3299, inStock: true },
      { name: 'Cookies & Cream (3kg)', price: 3299, inStock: true }
    ],
    description: 'Designed specifically for hardgainers needing clean calories. Supplies 60g multi-stage protein and 250g complex carbohydrates from whole oats and sweet potato starch.',
    specifications: {
      'Calories Per Serving': '1,250 kcal',
      'Protein': '60g Dual Whey & Casein',
      'Carbohydrate Matrix': '250g Clean Oats & Maltodextrin',
      'MCT Oils': '5g Healthy Fats'
    },
    ingredients: 'Complex Carb Blend (Maltodextrin, Whole Oat Flour, Sweet Potato Powder), Protein Blend (Whey Concentrate, Calcium Caseinate, Whey Isolate), MCT Powder, Cocoa Powder, Stevia.',
    nutritionalInformation: [
      { nutrient: 'Energy', amount: '1,250 kcal' },
      { nutrient: 'Protein', amount: '60 g' },
      { nutrient: 'Carbohydrates', amount: '252 g' },
      { nutrient: 'Dietary Fiber', amount: '7 g' },
      { nutrient: 'Fat', amount: '9 g' }
    ],
    usage: 'Blend 2 scoops with 500ml of whole milk or water. Drink between meals or before bedtime to maintain a positive caloric balance.'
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
    images: [
      'https://images.unsplash.com/photo-1622484216802-0e9e425e4c02?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { name: 'Peanut Butter Crunch (12 x 65g)', price: 1599, inStock: true },
      { name: 'Salted Caramel Crunch (12 x 65g)', price: 1599, inStock: true }
    ],
    description: 'Triple-layered gourmet protein snack with real roasted peanuts, soft nougat center, and crunchy crisps enrobed in dark Belgian chocolate. 21g protein, under 2g sugar.',
    specifications: {
      'Protein Per Bar': '21 Grams',
      'Sugar': '< 1.8 Grams',
      'Fiber': '9 Grams Prebiotic Fiber',
      'Box Size': '12 Individually Wrapped Bars'
    },
    ingredients: 'Protein Blend (Milk Protein Isolate, Whey Protein Isolate), Dark Chocolate Coating (Maltitol, Cocoa Butter, Chocolate Liquor), Isomalto-Oligosaccharides, Peanuts, Sea Salt.',
    nutritionalInformation: [
      { nutrient: 'Energy', amount: '220 kcal' },
      { nutrient: 'Protein', amount: '21 g' },
      { nutrient: 'Carbohydrates', amount: '18 g' },
      { nutrient: 'Sugars', amount: '1.5 g' },
      { nutrient: 'Fat', amount: '7 g' }
    ],
    usage: 'Enjoy as a convenient on-the-go snack, pre-workout energy boost, or guilt-free dessert substitute.'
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
    images: [
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { name: 'Stealth Matte Black', price: 599, inStock: true },
      { name: 'Iron Orange Accent', price: 599, inStock: true }
    ],
    description: 'Heavy duty military-grade cotton webbing with 5mm neoprene wrist padding. Designed to lock your grip onto heavy barbells during deadlifts, rows, and shrugs.',
    specifications: {
      'Material': '100% Heavy Duty Cotton Webbing',
      'Length': '24 Inches Extended Wrap Length',
      'Padding': '5mm Dense Neoprene Wrist Guard',
      'Capacity': 'Tested up to 450 KG / 1,000 LBS'
    },
    ingredients: 'Heavy-duty cotton, reinforced double cross-stitching, neoprene cushion.',
    nutritionalInformation: [],
    usage: 'Wrap tightly around barbells or dumbbells to eliminate grip fatigue and maximize back and hamstring activation.'
  },
  {
    _id: 'prod-7',
    name: 'Double Wall Stainless Steel Shaker (750ml)',
    slug: 'stainless-steel-shaker-750ml',
    brand: 'Iron District Gear',
    category: 'Shakers and Bottles',
    price: 1299,
    discountPrice: 899,
    stock: 50,
    rating: 4.8,
    numReviews: 38,
    images: [
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { name: 'Obsidian Black (750ml)', price: 899, inStock: true },
      { name: 'Brushed Raw Steel (750ml)', price: 899, inStock: true }
    ],
    description: 'Food-grade 304 stainless steel shaker bottle. Odor-resistant, BPA-free, with a silent blender grid that mixes the thickest whey protein without clumping or metallic taste.',
    specifications: {
      'Volume': '750 ml Capacity',
      'Material': 'Grade 304 Food-Safe Stainless Steel',
      'Cap': 'Leak-Proof Quick Snap Lock Lid',
      'Odor Resistance': '100% Odor & Stain Free'
    },
    ingredients: '18/8 Stainless Steel body, Food-Grade Polypropylene lid, Silicone seal.',
    nutritionalInformation: [],
    usage: 'Rinse with warm water after use. Dishwasher safe top rack.'
  },
  {
    _id: 'prod-8',
    name: 'Zinc & Magnesium Night Recovery (ZMA)',
    slug: 'zinc-magnesium-night-recovery-zma',
    brand: 'Iron District Labs',
    category: 'Vitamins and Supplements',
    price: 1199,
    discountPrice: 849,
    stock: 40,
    rating: 4.75,
    numReviews: 29,
    images: [
      'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { name: '90 Vegetarian Capsules (30 Days)', price: 849, inStock: true }
    ],
    description: 'High-absorption chelated zinc, magnesium glycinate, and active vitamin B6. Promotes restorative deep REM sleep, muscle tissue recovery, and natural hormone optimization.',
    specifications: {
      'Serving': '3 Capsules Before Bed',
      'Supply': '30 Day Supply',
      'Form': 'Chelated Bisglycinate (Gentle on stomach)'
    },
    ingredients: 'Magnesium Bisglycinate, Zinc Monomethionine, Pyridoxine HCl (Vitamin B6), Vegetable Cellulose Capsule.',
    nutritionalInformation: [
      { nutrient: 'Magnesium', amount: '450 mg' },
      { nutrient: 'Zinc', amount: '30 mg' },
      { nutrient: 'Vitamin B6', amount: '10.5 mg' }
    ],
    usage: 'Take 3 capsules for men (2 for women) with water 30-60 minutes before bedtime on an empty stomach. Avoid taking with dairy.'
  }
];

export const mockCategories = [
  'All Products',
  'Whey Protein',
  'Creatine',
  'Pre-workout',
  'Mass Gainer',
  'Protein Bars',
  'Vitamins and Supplements',
  'Gym Accessories',
  'Shakers and Bottles'
];

export const mockTrainers = [
  {
    id: 1,
    name: 'Vikram "The Forge" Rathore',
    title: 'Head Strength & Conditioning Coach',
    credentials: 'CSCS, Former National Powerlifting Record Holder',
    experience: '12+ Years Coaching Experience',
    specialties: 'Barbell Mechanics, Periodization, 1RM Peaking',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80',
    bio: 'Vikram has coached over 50 competitive lifters and hundreds of recreational athletes to lifetime personal records with disciplined programming.'
  },
  {
    id: 2,
    name: 'Aanya Sharma',
    title: 'Senior Physique & Hypertrophy Specialist',
    credentials: 'ACE Certified Master Trainer, Sports Nutritionist',
    experience: '9+ Years Experience',
    specialties: 'Body Composition, Contest Prep, Metabolic Re-programming',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80',
    bio: 'Aanya specializes in aesthetic muscular balance, biomechanics, and evidence-based nutrition protocols that produce lasting body transformations.'
  },
  {
    id: 3,
    name: 'Marcus Vance',
    title: 'Kinetic & Functional Movement Director',
    credentials: 'CrossFit L3, Kettlebell Master Coach',
    experience: '10+ Years Experience',
    specialties: 'Mobility, Deceleration Dynamics, High-Density Conditioning',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=800&q=80',
    bio: 'Former collegiate track athlete Marcus drives athletes past mental thresholds while safeguarding joint integrity through disciplined kinetic patterns.'
  }
];

export const mockFacilities = [
  {
    title: 'Heavy Barbell & Powerlifting Zone',
    description: '10 dedicated Olympic lifting platforms with Eleiko competition bars, calibrated steel plates, and chalk stations.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'ISO-Lateral Plate Loaded Suite',
    description: 'Custom selectorized and plate-loaded Arsenal Strength & Hammer Strength machines designed for targeted hypertrophy.',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: '40-Meter High-Traction Sprint Turf',
    description: 'Equipped with heavy prowler sleds, battle ropes, plyometric boxes, and medicine ball slam walls for athletic conditioning.',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Cardio & V02 Telemetry Loft',
    description: 'Concept2 RowErgs, SkiErgs, curved motorized-free treadmills, and Echo assault bikes with digital telemetry.',
    image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Locker Rooms & Finnish Dry Sauna',
    description: 'Private lockers, rainfall power showers, steam room, and cedarwood dry sauna for post-workout recovery.',
    image: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Fuel Bar & Supplement Pro Shop',
    description: 'On-site protein shakes, cold-brewed pre-workout on tap, and fresh inventory of genuine sports nutrition.',
    image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80'
  }
];

export const HERO_BACKGROUNDS = [
  {
    id: 'chalk-barbell',
    name: 'Chalk & Barbell',
    tag: 'Athletic Power & Adrenaline',
    url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=2400&q=90',
    brightness: 'brightness-[0.55] contrast-115 saturate-110',
  },
  {
    id: 'luxury-sanctuary',
    name: 'Dark Sanctuary',
    tag: 'Architectural Luxury Gym',
    url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=2400&q=90',
    brightness: 'brightness-[0.62] contrast-115',
  },
  {
    id: 'heavy-steel',
    name: 'Heavy Steel',
    tag: 'Muscular Dumbbell & Bodybuilding',
    url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2400&q=90',
    brightness: 'brightness-[0.58] contrast-110',
  },
  {
    id: 'iron-vault',
    name: 'Iron Vault',
    tag: 'Cinematic Physique Spotlight',
    url: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=2400&q=90',
    brightness: 'brightness-[0.55] contrast-115',
  },
];

export const HERO_SHOWCASES = [
  {
    id: 'floor',
    label: 'Sanctuary Floor',
    badge: '15,000 Sq. Ft.',
    title: 'Precision Architectural Gym',
    subtitle: 'Calibrated Eleiko & Hammer Strength',
    url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'athletes',
    label: 'Strength & Hypertrophy',
    badge: 'Dumbbells to 80kg',
    title: 'Elite Hypertrophy Suite',
    subtitle: 'Custom Dumbbells & Heavy Lifting Platforms',
    url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'power',
    label: 'Power & Platforms',
    badge: 'Olympic Steel',
    title: 'Competition Calibrated Racks',
    subtitle: 'Power Racks, Deadlift Platforms & Chalk Stations',
    url: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'recovery',
    label: 'Sauna & Recovery',
    badge: 'Finnish Sauna',
    title: 'Hydro & Thermal Recovery',
    subtitle: 'Finnish Dry Cedar Sauna & Cold Immersion',
    url: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=1400&q=85',
  },
];

