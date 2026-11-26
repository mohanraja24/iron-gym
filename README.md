# 🏋️‍♂️ IRON DISTRICT | Premium Gym Website & Complete E-Commerce Platform

A production-ready, full-stack MERN application engineered for physical gym businesses. Built with **React.js, Vite, Tailwind CSS, Node.js, Express.js, MongoDB, JWT authentication, and Razorpay**.

---

## ⚡ Quick Start Guide (Beginner Friendly)

### 1. Prerequisites Check
Ensure you have Node.js installed (v18+ recommended):
```bash
node -v
npm -v
```

### 2. Seeding the Database
Your local MongoDB is already configured. Run the seeder to populate all authentic supplements, membership plans, categories, and demo accounts:
```bash
npm run seed
```
*(Or navigate to backend: `cd backend && npm run seed`)*

### 3. Running the Backend Server
In Terminal 1:
```bash
npm run dev:backend
```
*(Runs on `http://localhost:5000`)*

### 4. Running the Frontend Website
In Terminal 2:
```bash
npm run dev:frontend
```
*(Runs on `http://localhost:5173`)*

---

## 🔑 Demo Access Credentials

| Role | Email | Password | Access Privileges |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@irondistrict.com` | `admin123` | Full Admin Dashboard, Product CRUD, Order Status Management, Category CRUD, Enquiry Pipeline |
| **Athlete** | `athlete@irondistrict.com` | `athlete123` | Customer Storefront, Cart, Checkout, Order History, Profile Tracking |

*(Tip: Both the Login Page and Admin Dashboard have one-click credential quick-fill buttons for fast testing!)*

---

## 🎨 Brand Identity & UI/UX Design System

- **Brand Name:** IRON DISTRICT
- **Heading Typography:** `Oswald` (Bold, athletic, uppercase)
- **Body Typography:** `Inter` (Clean, readable, modern)
- **Color Palette:**
  - Primary Background: `#0B0B0B`
  - Secondary Background: `#171717`
  - Card Elevated Background: `#202020`
  - Primary Athletic Accent: `#F05A28` (Iron District Orange)
  - Primary Text: `#FFFFFF`
  - Secondary Text: `#A3A3A3`
  - Structural Border: `#303030`

---

## 🌐 Full Feature Overview

### 1. Public Gym Portal
- **Sticky Header:** Brand logo, dynamic cart badge counter, authentication state switcher (Login / My Account), responsive mobile menu drawer.
- **Hero Section:** "BUILT THROUGH DISCIPLINE.", CTA buttons ("Explore Membership", "Explore Programs"), 4 key facility metrics.
- **About Section:** Brand story, training philosophy, facility collage, certified master coach highlights.
- **Training Programs:** 6 core disciplines (Power & Strength, Hypertrophy, Weight Loss, 1-on-1 Personal Coaching, Functional Performance, Cardio Telemetry). Interactive filter pills, detailed outcome cards, and pre-filled consultation modal.
- **Why Train With Us:** 3 clear pillars (CSCS Master Coaches, Calibrated Eleiko Iron, Biometric DXA Progression).
- **Facilities Tour:** 6 training zones (Heavy Barbell, ISO-Lateral Suite, 40m Sprint Turf, Cardio Loft, Cedarwood Dry Sauna, Fuel Bar & Pro Shop).
- **Membership Tiers:** Starter Monthly (₹2,499), Quarterly Athlete (₹6,499), Semi-Annual Pro (₹11,499 - Most Popular), Yearly Elite (₹19,999) with deep comparison matrix table.
- **Featured Supplements & Gear:** Direct product cards with instant Add-to-Cart.
- **Contact & Location:** Validated enquiry form, phone/email directory, operating hours, interactive dark-themed Google Maps embed.

### 2. High-Performance Fitness Store
- **Catalog Navigation:** Category filtering, brand filtering, live search bar, price range slider, in-stock only toggle, sorting (Price Low-to-High, High-to-Low, Verified Rating, Featured).
- **Product Details:** High-res image gallery with thumbnail switcher, flavor and size variant selectors, dynamic price calculations, nutritional facts table, full ingredient lists, directions of use, trust badges, related items.
- **Cart Management:** Persistent user cart merged with guest cart, quantity controls, auto-calculated shipping threshold (Free shipping over ₹999).
- **Checkout & Payments:**
  - **Razorpay Online:** UPI (GPay, PhonePe, Paytm), Credit/Debit cards, NetBanking with HMAC-SHA256 server verification.
  - **Cash on Delivery:** Direct doorstep fulfillment.
- **Order Confirmation:** Unique order tracking number (`ORD-IRN-XXXX`), live 4-stage lifecycle timeline (Confirmed -> Processing -> Shipped -> Delivered), printable receipt.

### 3. Operations Admin Dashboard (`/admin`)
- **Executive Metrics:** Total Revenue, Total Orders, Registered Athletes, Low-Stock Inventory Alerts, Recent Transactions table.
- **Products & Supplements:** Live search, modal form to Add/Edit supplements, variant management, stock adjustments, deletion.
- **Orders & Fulfillment:** Full order table, filter by order status, dropdown selector to update order lifecycle in real time.
- **Categories:** Add, edit, and organize product categories.
- **Membership Management:** Edit pricing and toggle online self-activation vs front-desk registration.
- **Enquiry Pipeline:** View messages submitted via contact and program consultation forms, mark as Contacted or Resolved.

---

## 🔌 How Frontend Connects to Backend (Mentor Explanation)

1. **Vite Proxy (`frontend/vite.config.js`):**
   ```javascript
   proxy: {
     '/api': {
       target: 'http://localhost:5000',
       changeOrigin: true
     }
   }
   ```
2. **Centralized Axios Client (`frontend/src/services/api.js`):**
   - Automatically reads `VITE_API_URL` (default `http://localhost:5000/api`).
   - Automatically attaches your JWT authentication token to the `Authorization: Bearer <token>` header whenever you are logged in.
   - Gracefully handles 401 unauthorized errors if your token expires.
3. **CORS Handling (`backend/src/server.js`):**
   - Allows requests originating from `http://localhost:5173` with credentials support.

---

## 🛠️ Third-Party Credentials Configuration

### 1. MongoDB Atlas (Cloud Database)
1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free **M0 Cluster**.
3. Under **Database Access**, create a user with a secure password.
4. Under **Network Access**, click **Add IP Address** -> **Allow Access from Anywhere (`0.0.0.0/0`)**.
5. Click **Connect** -> **Drivers** (Node.js) and copy the connection string into `backend/.env`:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/irondistrict?retryWrites=true&w=majority
   ```

### 2. Razorpay (Payment Gateway)
1. Sign up at [dashboard.razorpay.com](https://dashboard.razorpay.com).
2. Toggle to **Test Mode**.
3. Go to **Settings** -> **API Keys** -> **Generate Key**.
4. Copy the credentials into `backend/.env` and `frontend/.env`:
   ```env
   # In backend/.env
   RAZORPAY_KEY_ID=rzp_test_YourKeyId
   RAZORPAY_KEY_SECRET=YourSecretKey

   # In frontend/.env
   VITE_RAZORPAY_KEY_ID=rzp_test_YourKeyId
   ```

### 3. Cloudinary (Image Hosting)
1. Sign up at [cloudinary.com](https://cloudinary.com).
2. In your dashboard, copy **Cloud Name**, **API Key**, and **API Secret** into `backend/.env`:
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

---

## 📡 REST API Reference

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register new customer account | Public |
| `POST` | `/api/auth/login` | Authenticate user & return JWT | Public |
| `GET` | `/api/auth/me` | Fetch active user profile | Private |
| `GET` | `/api/products` | Query products catalog with filters | Public |
| `GET` | `/api/products/:id` | Single product details | Public |
| `POST` | `/api/products` | Create supplement/gear item | Admin |
| `PUT` | `/api/products/:id` | Update product details & stock | Admin |
| `DELETE` | `/api/products/:id` | Delete product | Admin |
| `GET` | `/api/categories` | Get category hierarchy | Public |
| `GET` | `/api/cart` | Get user persistent cart | Private |
| `POST` | `/api/cart/items` | Add/update item in cart | Private |
| `DELETE` | `/api/cart/items/:id`| Remove item from cart | Private |
| `POST` | `/api/orders` | Create order (COD or Online) | Public / Private |
| `GET` | `/api/orders/my-orders`| Customer previous order history | Private |
| `GET` | `/api/orders` | View all customer orders | Admin |
| `PUT` | `/api/orders/:id/status`| Update order status lifecycle | Admin |
| `POST` | `/api/payments/razorpay/create-order` | Generate Razorpay order | Public / Private |
| `POST` | `/api/payments/razorpay/verify` | Verify Razorpay HMAC signature | Public / Private |
| `GET` | `/api/memberships` | View membership plans | Public |
| `POST` | `/api/enquiries` | Submit contact form / consultation | Public |
| `GET` | `/api/admin/dashboard` | Aggregated executive KPIs | Admin |

---

© 2026 IRON DISTRICT. All rights reserved.

#   i r o n - g y m  
 