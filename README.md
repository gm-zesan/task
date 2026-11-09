# Small E-commerce Management System (Multi-Shop & Shared Catalog)

[![Laravel](https://img.shields.io/badge/Laravel-11%2F12-FF2D20?style=flat&logo=laravel)](https://laravel.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)](https://react.dev)
[![Inertia.js](https://img.shields.io/badge/Inertia.js-3.0-9553E9?style=flat&logo=inertia)](https://inertiajs.com)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=flat&logo=tailwindcss)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org)
[![PHP](https://img.shields.io/badge/PHP-8.3%2B-777BB4?style=flat&logo=php)](https://php.net)

A multi-store e-commerce management platform built for a job assessment evaluation. It empowers administrators to manage shops and master products while allowing shop owners to browse, adopt, and customize products from a crowdsourced **Shared Product Catalog** for their own independent storefronts.

---

## ⚡ Quick Start & Setup Guide

### 1. Prerequisites

- **PHP** >= 8.3
- **Composer** >= 2.6
- **Node.js** >= 20.0
- **MySQL** 8.0+ (or SQLite)

### 2. Installation Commands

```bash
# Clone the repository
git clone https://github.com/gm-zesan/task.git
cd task

# Install backend dependencies
composer install

# Install frontend dependencies
npm install

# Setup environment
cp .env.example .env
php artisan key:generate

# Configure your database in .env (MySQL or SQLite)
# Example for MySQL:
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=task
# DB_USERNAME=root
# DB_PASSWORD=your_password

# Run migrations and seeders (populates demo shops, catalog, and test accounts)
php artisan migrate:fresh --seed

# Create storage symlink for uploaded product/shop images
php artisan storage:link

# Start development servers
composer run dev
```

Visit **`http://localhost:8000`** in your browser.

---

## 🧪 Running Automated Tests

Run the full automated test suite covering multi-tenant shop isolation, authentication, merchant product adoption, and fallback cascading:

```bash
php artisan test
```

All **56 tests (229 assertions)** pass with 100% success using an isolated SQLite in-memory test database.

---

## 🔑 Demo Evaluation Accounts

All accounts share the default password: **`password`**

| Role              | Email                     | Password   | Assigned Shop      | Notes                                                   |
| ----------------- | ------------------------- | ---------- | ------------------ | ------------------------------------------------------- |
| **Administrator** | `admin@ecommerce.test`    | `password` | _All Shops_        | Manages shops, users, global catalog                    |
| **Shop Owner 1**  | `owner1@ecommerce.test`   | `password` | **Lumina Studio**  | Adopts catalog products, customizes prices & thumbnails |
| **Shop Owner 2**  | `owner2@ecommerce.test`   | `password` | **Artisan Living** | Adopts shared products, contributes new products        |
| **Customer**      | `customer@ecommerce.test` | `password` | _N/A (Shopper)_    | Browses verified shops and shop-assigned items only     |

---

## 🎯 Core Features & Architecture Highlights

1. **Shared Master Catalog**:
    - Both Administrators and Shop Owners can contribute items to the shared catalog.
    - Products added by any user immediately become available for other merchants to adopt.
2. **Storefront Customization Overrides**:
    - Shop owners can set a **custom price**, **custom marketing title**, **custom description**, and **custom thumbnail** specific to their shop.
    - Fallback cascade ensures un-overridden fields seamlessly use master catalog defaults (`custom_price ?? product.base_price`).
3. **Strict Customer Isolation**:
    - Customers only see active shops and products assigned to that specific shop.
    - Products that are not assigned to any shop are completely invisible to customers.
4. **Anti-AI Slop Premium Design**:
    - Built with Instrument Sans typography, clean 1px border geometry, monochromatic contrast, and editorial product framing inspired by Linear, SSENSE, and Shopify Plus.

---

## 📮 Submission Details

- **Assessment**: Small E-commerce Management
- **Deadline**: 11 Nov, 2026
- **Submission Email**: `career@csnbangladesh.com`
