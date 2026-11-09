<?php

namespace App\Http\Controllers\Merchant;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ShopProduct;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the merchant portal dashboard.
     */
    public function index(Request $request): Response
    {
        $shop = $request->user()->shop;

        $totalListings = ShopProduct::where('shop_id', $shop->id)->count();
        $publishedListings = ShopProduct::where('shop_id', $shop->id)->where('is_published', true)->count();
        $customizedListings = ShopProduct::where('shop_id', $shop->id)
            ->where(function ($q) {
                $q->whereNotNull('custom_price')
                    ->orWhereNotNull('custom_name')
                    ->orWhereNotNull('custom_description')
                    ->orWhereNotNull('custom_thumbnail_url');
            })->count();

        $totalCatalogProducts = Product::where('is_active', true)->count();
        $availableToAdopt = $totalCatalogProducts - $totalListings;

        $recentListings = ShopProduct::where('shop_id', $shop->id)
            ->with(['product'])
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('merchant/dashboard', [
            'shop' => [
                'id' => $shop->id,
                'name' => $shop->name,
                'slug' => $shop->slug,
                'status' => $shop->status,
                'logo_url' => $shop->logo_url,
                'banner_url' => $shop->banner_url,
            ],
            'metrics' => [
                'totalListings' => $totalListings,
                'publishedListings' => $publishedListings,
                'customizedListings' => $customizedListings,
                'totalCatalogProducts' => $totalCatalogProducts,
                'availableToAdopt' => max(0, $availableToAdopt),
            ],
            'recentListings' => $recentListings,
        ]);
    }
}
