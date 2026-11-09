<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Shop;
use App\Models\ShopProduct;
use Inertia\Inertia;
use Inertia\Response;

class ProductDetailController extends Controller
{
    /**
     * Display a shop-specific product detail view.
     * Enforces that products not assigned to this shop return 404.
     */
    public function show(Shop $shop, string $productSlug): Response
    {
        if ($shop->status !== 'active') {
            abort(404, 'This shop is currently inactive.');
        }

        // Find the product in the master catalog
        $product = Product::where('slug', $productSlug)
            ->where('is_active', true)
            ->firstOrFail();

        // Enforce shop assignment: Must be actively assigned and published in THIS shop
        $shopProduct = ShopProduct::query()
            ->where('shop_id', $shop->id)
            ->where('product_id', $product->id)
            ->where('is_published', true)
            ->with(['product'])
            ->firstOrFail();

        // Other related products from the SAME shop (for "More from this shop" section)
        $relatedProducts = ShopProduct::query()
            ->where('shop_id', $shop->id)
            ->where('product_id', '!=', $product->id)
            ->where('is_published', true)
            ->whereHas('product', fn ($q) => $q->where('is_active', true))
            ->with(['product:id,name,slug,sku,base_price,description,thumbnail_url'])
            ->inRandomOrder()
            ->take(4)
            ->get();

        return Inertia::render('storefront/product-show', [
            'shop' => [
                'id' => $shop->id,
                'name' => $shop->name,
                'slug' => $shop->slug,
                'description' => $shop->description,
                'logo_url' => $shop->logo_url,
            ],
            'shopProduct' => $shopProduct,
            'relatedProducts' => $relatedProducts,
        ]);
    }
}
