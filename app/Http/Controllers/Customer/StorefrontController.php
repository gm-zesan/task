<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Shop;
use App\Models\ShopProduct;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    /**
     * Display a specific shop's storefront and its assigned products only.
     */
    public function show(Request $request, Shop $shop): Response
    {
        if ($shop->status !== 'active') {
            abort(404, 'This shop is currently inactive.');
        }

        $search = $request->query('search');
        $sort = $request->query('sort', 'latest');

        $shopProductsQuery = ShopProduct::query()
            ->where('shop_id', $shop->id)
            ->where('is_published', true)
            ->whereHas('product', fn ($q) => $q->where('is_active', true))
            ->with(['product:id,name,slug,sku,base_price,description,thumbnail_url'])
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('custom_name', 'like', "%{$search}%")
                        ->orWhere('custom_description', 'like', "%{$search}%")
                        ->orWhereHas('product', function ($pq) use ($search) {
                            $pq->where('name', 'like', "%{$search}%")
                                ->orWhere('description', 'like', "%{$search}%")
                                ->orWhere('sku', 'like', "%{$search}%");
                        });
                });
            });

        // Sorting
        match ($sort) {
            'price_asc' => $shopProductsQuery->orderByRaw('COALESCE(custom_price, (SELECT base_price FROM products WHERE products.id = shop_products.product_id)) ASC'),
            'price_desc' => $shopProductsQuery->orderByRaw('COALESCE(custom_price, (SELECT base_price FROM products WHERE products.id = shop_products.product_id)) DESC'),
            'name_asc' => $shopProductsQuery->orderByRaw('COALESCE(custom_name, (SELECT name FROM products WHERE products.id = shop_products.product_id)) ASC'),
            default => $shopProductsQuery->latest(),
        };

        $products = $shopProductsQuery->paginate(12)->withQueryString();

        return Inertia::render('storefront/shop-show', [
            'shop' => [
                'id' => $shop->id,
                'name' => $shop->name,
                'slug' => $shop->slug,
                'description' => $shop->description,
                'logo_url' => $shop->logo_url,
                'banner_url' => $shop->banner_url,
                'owner' => [
                    'name' => $shop->owner?->name,
                ],
            ],
            'products' => $products,
            'filters' => [
                'search' => $search,
                'sort' => $sort,
            ],
        ]);
    }
}
