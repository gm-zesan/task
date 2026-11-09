<?php

namespace App\Http\Controllers\Merchant;

use App\Http\Controllers\Controller;
use App\Models\ShopProduct;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ShopProductController extends Controller
{
    /**
     * Display a listing of the merchant's current shop products.
     */
    public function index(Request $request): Response
    {
        $shop = $request->user()->shop;
        $search = $request->query('search');

        $products = ShopProduct::query()
            ->where('shop_id', $shop->id)
            ->with(['product:id,name,slug,sku,base_price,description,thumbnail_url,created_by'])
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('custom_name', 'like', "%{$search}%")
                        ->orWhereHas('product', function ($pq) use ($search) {
                            $pq->where('name', 'like', "%{$search}%")
                                ->orWhere('sku', 'like', "%{$search}%");
                        });
                });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('merchant/products/index', [
            'products' => $products,
            'filters' => [
                'search' => $search,
            ],
            'shop' => [
                'id' => $shop->id,
                'name' => $shop->name,
                'slug' => $shop->slug,
            ],
        ]);
    }

    /**
     * Show the edit form to modify shop-specific product overrides.
     */
    public function edit(Request $request, ShopProduct $shopProduct): Response
    {
        $shop = $request->user()->shop;

        if ($shopProduct->shop_id !== $shop->id && ! $request->user()->isAdmin()) {
            abort(403, 'Unauthorized access to this shop product.');
        }

        $shopProduct->loadMissing('product');

        return Inertia::render('merchant/products/edit', [
            'shopProduct' => $shopProduct,
            'shop' => [
                'id' => $shop->id,
                'name' => $shop->name,
                'slug' => $shop->slug,
            ],
        ]);
    }

    /**
     * Update shop-specific product overrides (price, title, description, thumbnail, stock, visibility).
     */
    public function update(Request $request, ShopProduct $shopProduct): RedirectResponse
    {
        $shop = $request->user()->shop;

        if ($shopProduct->shop_id !== $shop->id && ! $request->user()->isAdmin()) {
            abort(403, 'Unauthorized access to this shop product.');
        }

        $validated = $request->validate([
            'custom_price' => ['nullable', 'numeric', 'min:0'],
            'custom_name' => ['nullable', 'string', 'max:255'],
            'custom_description' => ['nullable', 'string'],
            'custom_thumbnail_url' => ['nullable', 'string', 'max:2048'],
            'custom_thumbnail_file' => ['nullable', 'image', 'max:3072'], // 3MB
            'stock' => ['required', 'integer', 'min:0'],
            'is_published' => ['required', 'boolean'],
            'reset_price' => ['nullable', 'boolean'],
            'reset_name' => ['nullable', 'boolean'],
            'reset_description' => ['nullable', 'boolean'],
            'reset_thumbnail' => ['nullable', 'boolean'],
        ]);

        $customThumbnail = $shopProduct->custom_thumbnail_url;

        if (! empty($validated['reset_thumbnail'])) {
            $customThumbnail = null;
        } elseif ($request->hasFile('custom_thumbnail_file')) {
            $path = $request->file('custom_thumbnail_file')->store('products/overrides', 'public');
            $customThumbnail = '/storage/'.$path;
        } elseif (isset($validated['custom_thumbnail_url'])) {
            $customThumbnail = $validated['custom_thumbnail_url'] ?: null;
        }

        $shopProduct->update([
            'custom_price' => ! empty($validated['reset_price']) ? null : ($validated['custom_price'] ?? null),
            'custom_name' => ! empty($validated['reset_name']) ? null : ($validated['custom_name'] ?? null),
            'custom_description' => ! empty($validated['reset_description']) ? null : ($validated['custom_description'] ?? null),
            'custom_thumbnail_url' => $customThumbnail,
            'stock' => $validated['stock'],
            'is_published' => $validated['is_published'],
        ]);

        return redirect()->route('merchant.products.index')
            ->with('success', 'Shop product overrides updated successfully!');
    }

    /**
     * Remove the product listing from this shop.
     * The master product in the shared catalog remains intact.
     */
    public function destroy(Request $request, ShopProduct $shopProduct): RedirectResponse
    {
        $shop = $request->user()->shop;

        if ($shopProduct->shop_id !== $shop->id && ! $request->user()->isAdmin()) {
            abort(403, 'Unauthorized access to this shop product.');
        }

        $productName = $shopProduct->effective_name;
        $shopProduct->delete();

        return redirect()->route('merchant.products.index')
            ->with('success', "'{$productName}' was removed from your shop.");
    }
}
