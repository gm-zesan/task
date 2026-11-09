<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Shop;
use App\Models\ShopProduct;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the system-wide admin control plane dashboard.
     */
    public function index(): Response
    {
        $totalShops = Shop::count();
        $activeShops = Shop::where('status', 'active')->count();
        $totalCatalogProducts = Product::count();
        $totalShopOwners = User::where('role', UserRole::SHOP_OWNER->value)->count();
        $totalListings = ShopProduct::count();

        $recentShops = Shop::with(['owner:id,name,email'])
            ->withCount('shopProducts')
            ->latest()
            ->take(5)
            ->get();

        $recentProducts = Product::with(['creator:id,name,role'])
            ->withCount('shopProducts')
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('admin/dashboard', [
            'metrics' => [
                'totalShops' => $totalShops,
                'activeShops' => $activeShops,
                'totalCatalogProducts' => $totalCatalogProducts,
                'totalShopOwners' => $totalShopOwners,
                'totalListings' => $totalListings,
            ],
            'recentShops' => $recentShops,
            'recentProducts' => $recentProducts,
        ]);
    }
}
