<?php

use App\Enums\UserRole;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Admin\ShopController as AdminShopController;
use App\Http\Controllers\Admin\ShopOwnerController as AdminShopOwnerController;
use App\Http\Controllers\Customer\ProductDetailController;
use App\Http\Controllers\Customer\ShopDirectoryController;
use App\Http\Controllers\Customer\StorefrontController;
use App\Http\Controllers\Merchant\CatalogController as MerchantCatalogController;
use App\Http\Controllers\Merchant\DashboardController as MerchantDashboardController;
use App\Http\Controllers\Merchant\ShopProductController as MerchantShopProductController;
use App\Http\Controllers\Merchant\ShopSettingsController as MerchantShopSettingsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Public Customer Storefront Routes
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    return redirect()->route('shops.index');
})->name('home');

Route::get('/shops', [ShopDirectoryController::class, 'index'])->name('shops.index');
Route::get('/shops/{shop:slug}', [StorefrontController::class, 'show'])->name('shops.show');
Route::get('/shops/{shop:slug}/products/{productSlug}', [ProductDetailController::class, 'show'])->name('shops.products.show');

/*
|--------------------------------------------------------------------------
| Authenticated Dashboard Redirection Hub
|--------------------------------------------------------------------------
*/
Route::middleware(['auth'])->get('/dashboard', function (Request $request) {
    $user = $request->user();

    return match ($user->role) {
        UserRole::ADMIN->value => redirect()->route('admin.dashboard'),
        UserRole::SHOP_OWNER->value => redirect()->route('merchant.dashboard'),
        default => redirect()->route('shops.index'),
    };
})->name('dashboard');

/*
|--------------------------------------------------------------------------
| Merchant Portal Routes (Shop Owners)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'role:shop_owner'])->prefix('merchant')->as('merchant.')->group(function () {
    Route::get('/no-shop', function () {
        return Inertia::render('merchant/no-shop');
    })->name('no-shop');

    Route::middleware(['has_shop'])->group(function () {
        Route::get('/dashboard', [MerchantDashboardController::class, 'index'])->name('dashboard');

        // Shared Catalog Browser & Adoption
        Route::get('/catalog', [MerchantCatalogController::class, 'index'])->name('catalog.index');
        Route::post('/catalog/adopt', [MerchantCatalogController::class, 'adopt'])->name('catalog.adopt');
        Route::get('/catalog/create', [MerchantCatalogController::class, 'create'])->name('catalog.create');
        Route::post('/catalog', [MerchantCatalogController::class, 'store'])->name('catalog.store');

        // My Shop Listings & Custom Overrides
        Route::get('/products', [MerchantShopProductController::class, 'index'])->name('products.index');
        Route::get('/products/{shopProduct}/edit', [MerchantShopProductController::class, 'edit'])->name('products.edit');
        Route::put('/products/{shopProduct}', [MerchantShopProductController::class, 'update'])->name('products.update');
        Route::delete('/products/{shopProduct}', [MerchantShopProductController::class, 'destroy'])->name('products.destroy');

        // Shop Branding & Profile Settings
        Route::get('/settings', [MerchantShopSettingsController::class, 'edit'])->name('settings.edit');
        Route::put('/settings', [MerchantShopSettingsController::class, 'update'])->name('settings.update');
    });
});

/*
|--------------------------------------------------------------------------
| Admin Control Plane Routes (Administrators)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'role:admin'])->prefix('admin')->as('admin.')->group(function () {
    Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');

    // Shop Management (CRUD)
    Route::resource('shops', AdminShopController::class)->except(['show', 'edit', 'create']);

    // Master Catalog Management (CRUD)
    Route::resource('products', AdminProductController::class)->except(['show', 'edit', 'create']);

    // Shop Owner Account Management
    Route::resource('owners', AdminShopOwnerController::class)->only(['index', 'store', 'update', 'destroy']);
});

require __DIR__.'/settings.php';
