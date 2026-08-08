# SOULOCAL - Hyperlocal Multi-Vendor Marketplace & Delivery Platform

> **"Everything Local. Delivered Faster."**

SOULocal is a full-stack hyperlocal multi-vendor marketplace and logistics delivery platform built with React, Node.js, Express, TypeScript, Prisma, PostgreSQL/SQLite, Three.js, and Tailwind CSS.

---

## 🌟 Key Features & Role Portals

### 1. 👤 Customer Portal
- Browse verified neighborhood stores across Chennai delivery zones (Anna Nagar, T Nagar, Adyar, Velachery, Chennai Central).
- Search products, filter by category, discount, price, and store availability.
- Shopping cart with automatic stock checks and real-time total calculations.
- Transactional checkout (Cash on Delivery & Payment Gateway abstraction).
- **Interactive 3D Live Delivery Tracker**: Real-time route visualization showing store -> animated delivery vehicle -> customer location pin.

### 2. 🏪 Vendor Portal
- Dashboard KPIs: Today's Sales, Lifetime Revenue, Pending Orders, Active & Out-of-Stock Products.
- Full product catalog CRUD management (images, discounts, prices, stock levels).
- Order Fulfillment Workflow: Accept Order -> Start Preparation -> Mark Ready for Pickup.

### 3. 🚚 Driver Fleet Console
- Online / Offline / Busy dispatch status switcher.
- Available deliveries queue in driver's assigned zone.
- Step-by-Step Delivery State Machine:
  `DRIVER_ACCEPTED` → `GOING_TO_VENDOR` → `ARRIVED_AT_VENDOR` → `PICKED_UP` → `GOING_TO_CUSTOMER` → `DELIVERED`.

### 4. 👑 Admin Control Center & Fleet Command Center
- **3D Live Operations Fleet Center**: Real-time 3D isometric operational center visualizing active delivery routes, vendor hubs, driver locations, and status hotspots.
- Platform analytics: Revenue trends, order breakdown, vendor & driver leaderboards.
- Vendor Approvals & Suspension.
- Driver Fleet Management & Zone Assignment.
- Manual Driver Dispatch Override.
- Delivery Zones Editor (fallback durations & zone boundary configuration).

---

## ⚡ Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, React Three Fiber, Three.js, TanStack Query, Recharts, Lucide Icons
- **Backend**: Node.js, Express, TypeScript, JWT (Access + Refresh tokens), bcrypt, Zod validation
- **Database**: Prisma ORM, SQLite (out-of-the-box zero config execution) / PostgreSQL support
- **Architecture**: Clean Monorepo structure (`apps/web`, `apps/api`, `packages/shared`)

---

## 🔑 Demo Account Credentials

| Role | Email | Password | Access / Persona |
|---|---|---|---|
| 👑 **Admin** | `admin@soulocal.com` | `admin123` | Master Platform Control & 3D Live Ops Map |
| 🏪 **Vendor** | `freshmart@soulocal.com` | `password123` | Local Fresh Mart (Anna Nagar Store) |
| 🚚 **Driver** | `driver.karthik@soulocal.com` | `password123` | Karthik (TVS iQube Electric Scooter) |
| 👤 **Customer** | `customer.deepak@soulocal.com` | `password123` | Deepak V (Anna Nagar) |

> 💡 **Quick Persona Switcher**: Click the **"Demo Roles"** button in the top right navbar at any time to instantly switch between these demo accounts with 1-click!

---

## 🚀 Installation & Local Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Prisma Client & Push Database Schema
```bash
npm run db:generate
npm run db:push
```

### 3. Seed Database
Populate database with Admin, Vendors, Drivers, Customers, Delivery Zones, Products, Orders, and Notifications:
```bash
npm run db:seed
```

### 4. Run Development Application
Starts Express Backend API on `http://localhost:5000` and Vite Frontend Web on `http://localhost:3000`:
```bash
npm run dev
```

---

## 📁 Monorepo Folder Structure

```
soulocal/
├── apps/
│   ├── web/                    # React 18 + TS + Vite + Tailwind + R3F 3D Scenes
│   └── api/                    # Node.js + Express + TS + JWT + Prisma API Services
├── packages/
│   └── shared/                 # Shared TypeScript types, Zod schemas & DTOs
├── prisma/
│   ├── schema.prisma           # Prisma Data Model (15+ entities with relations & indexes)
│   └── seed.ts                 # Real seed dataset
├── docker-compose.yml          # PostgreSQL & Adminer service definition
├── package.json                # Root monorepo workspace definition
└── README.md
```

---

## 🛡️ Production Build & Verification

```bash
# Build shared packages, backend API & frontend web
npm run build
```
