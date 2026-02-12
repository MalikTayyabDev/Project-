# E-Commerce Platform Completion Plan (9 Phases)

## Phase 1: Project Setup (Migration to MongoDB Atlas)
- [ ] Update prisma/schema.prisma: Change provider to "mongodb", ensure models compatible (User with Role enum, Product, Cart, Order, etc.).
- [ ] Install/update deps: npm i @prisma/client (MongoDB support), prisma generate.
- [ ] Update .env: Add DATABASE_URL with MongoDB Atlas URI (user to provide).
- [ ] Run prisma db push/migrate to create collections in Atlas.
- [ ] Test connection: Run server, check if queries work (e.g., getAllUsers).
- [ ] Restart servers, verify home page loads products from MongoDB.

## Fix Auth Issues (Pre-Phase 2)
- [ ] Update NextAuth to v5 (Auth.js): Install next-auth@beta, update route.ts with new syntax (auth(config) instead of NextAuthOptions), fix TS types (import { AuthConfig } from 'next-auth', define Session/User interfaces with role).
- [ ] Test login/register: Use demo users, verify JWT token, role in session, redirects (admin->/admin, vendor->/vendor, customer->/).
- [ ] Update register API: Ensure /api/register calls backend /api/users POST with name/email/password/role=CUSTOMER, auto-signIn after success.

## Phase 2: User Authentication (Complete with Fixes)
- [ ] Backend: User model with name/email/password/role (enum: ADMIN/VENDOR/CUSTOMER), JWT login/signup, bcrypt hashing, auth middleware for protected routes.
- [ ] Frontend: Login/register pages with NextAuth Credentials, role-based redirects in middleware, persistent session (localStorage/cookies).
- [ ] Test: Login as admin/vendor/customer, verify access to respective dashboards/pages.

## Phase 3: Product System
- [ ] Backend: Product model (title/description/price/category/stock/vendorId/images), CRUD APIs (protected for admin/vendor).
- [ ] Add image upload: Install multer/cloudinary, add /api/products/upload endpoint, store URLs in model.
- [ ] Frontend: Product listing/grid (Tailwind), details page, category filtering/sorting/search.
- [ ] Test: Admin/vendor add/update/delete product with image, customer view/filter.

## Phase 4: Cart & Checkout
- [ ] Backend: Cart model (userId/productId/quantity), APIs (add/remove/update/get cart).
- [ ] Frontend: Cart page (list/total/update/remove), checkout page (shipping/payment selection).
- [ ] Test: Add to cart, update qty, proceed to checkout.

## Phase 5: Order & Payment System
- [ ] Backend: Order model (user/products/shipping/paymentStatus), APIs for create/list/update status.
- [ ] Integrate Stripe: Install stripe, add /api/payment/create-intent, handle webhooks for status update.
- [ ] Frontend: Checkout with Stripe Elements (card input), redirect to success, orders history page, admin order management.
- [ ] Test: Complete checkout with test card, verify order creation/status.

## Phase 6: Vendor System (Optional - Included)
- [ ] Backend: Extend User for vendor (shopName/description), vendor-specific product APIs, commission logic in orders.
- [ ] Frontend: Vendor registration/dashboard, product management page, sales/orders view.
- [ ] Test: Vendor login, add/manage products, view earnings.

## Phase 7: Admin Dashboard
- [ ] Enhance: Manage users/vendors/products/orders, analytics (sales/revenue/top products), categories/banners/coupons.
- [ ] Test: Admin login, CRUD operations, view stats.

## Phase 8: Enhancements
- [ ] Add reviews/ratings: Model/API/component for product reviews.
- [ ] Coupons/discounts: Model for codes, apply in cart/checkout.
- [ ] Improve search: MongoDB text index/full-text.
- [ ] Wishlist persistence, email notifications (nodemailer), multi-language/currency (next-intl/i18n).
- [ ] Flash sales: Timer component, discounted products.
- [ ] Test: Review submission, coupon apply, search accuracy.

## Phase 9: Deployment
- [ ] Update .env for prod (Atlas URI, Stripe keys, Cloudinary).
- [ ] Frontend: Deploy to Vercel (git connect, env vars).
- [ ] Backend: Deploy to Render (Docker if needed, Prisma push).
- [ ] Database: Atlas cluster setup, storage: Cloudinary.
- [ ] CI/CD: GitHub Actions for tests/deploy on push.
- [ ] Test: Prod URLs, end-to-end flows.

Progress updated after each step. Current: Starting Phase 1.

## Debug and Fix Phase (Current Focus)
- [x] Update TODO.md with steps
- [x] Fix image paths in components (match public/ filenames with spaces) - No major mismatches found; category icons use spaces, product images use placeholder
- [ ] Upgrade NextAuth to v5 (install beta, update route.ts, types, middleware) - Reverted to v4 for stability; v5 beta caused import errors
- [x] Update register API to call backend and auto-signIn
- [x] Remove unused mysql dep from server/package.json
- [ ] Test full e-commerce flows: Home -> Shop (products/filter) -> Product detail -> Add to cart -> Checkout -> Orders
- [ ] Test auth: Login/Register with demo users, role redirects (admin/vendor/customer)
- [ ] Test admin dashboard: CRUD users/products/orders
- [ ] Fix any remaining errors (console, 404s, fetches)
- [ ] Git commit fixes and push to GitHub
