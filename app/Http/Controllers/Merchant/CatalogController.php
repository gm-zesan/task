<?php

namespace App\Http\Controllers\Merchant;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ShopProduct;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CatalogController extends Controller
{
    /**
     * Display the shared product catalog for merchants to explore and adopt.
     */
    public function index(Request $request): Response
    {
        $shop = $request->user()->shop;
        $search = $request->query('search');
        $filter = $request->query('filter', 'all'); // 'all', 'available', 'adopted'

        $query = Product::query()
            ->where('is_active', true)
            ->with(['creator:id,name,role'])
            ->withExists(['shopProducts as is_adopted' => function ($q) use ($shop) {
                $q->where('shop_id', $shop->id);
            }])
            ->when($search, function ($q, $search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('name', 'like', "%{$search}%")
                        ->orWhere('sku', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            });

        if ($filter === 'available') {
            $query->whereDoesntHave('shopProducts', function ($q) use ($shop) {
                $q->where('shop_id', $shop->id);
            });
        } elseif ($filter === 'adopted') {
            $query->whereHas('shopProducts', function ($q) use ($shop) {
                $q->where('shop_id', $shop->id);
            });
        }

        $catalog = $query->latest()->paginate(12)->withQueryString();

        return Inertia::render('merchant/catalog/index', [
            'catalog' => $catalog,
            'filters' => [
                'search' => $search,
                'filter' => $filter,
            ],
            'shop' => [
                'id' => $shop->id,
                'name' => $shop->name,
                'slug' => $shop->slug,
            ],
        ]);
    }

    /**
     * Adopt a product from the shared catalog into the merchant's shop.
     */
    public function adopt(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'product_id' => ['required', 'exists:products,id'],
        ]);

        $shop = $request->user()->shop;
        $product = Product::findOrFail($validated['product_id']);

        // Check if already adopted
        $exists = ShopProduct::where('shop_id', $shop->id)
            ->where('product_id', $product->id)
            ->exists();

        if ($exists) {
            return back()->with('error', 'This product is already listed in your shop.');
        }

        ShopProduct::create([
            'shop_id' => $shop->id,
            'product_id' => $product->id,
            'custom_price' => null, // Defaults to product base_price
            'custom_name' => null,
            'custom_description' => null,
            'custom_thumbnail_url' => null,
            'stock' => 10,
            'is_published' => true,
        ]);

        return back()->with('success', "'{$product->name}' has been added to your shop!");
    }

    /**
     * Show form for shop owner to contribute a new product to the shared catalog.
     */
    public function create(): Response
    {
        return Inertia::render('merchant/catalog/create');
    }

    /**
     * Store a new product contributed by the shop owner into the shared catalog
     * and automatically add it to the merchant's shop.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'sku' => ['required', 'string', 'max:100', 'unique:products,sku'],
            'base_price' => ['required', 'numeric', 'min:0.01'],
            'description' => ['required', 'string'],
            'thumbnail_url' => ['nullable', 'string', 'max:2048'],
            'thumbnail_file' => ['nullable', 'image', 'max:3072'], // 3MB max
            'initial_stock' => ['nullable', 'integer', 'min:0'],
        ]);

        $thumbnailUrl = $validated['thumbnail_url'] ?? null;
        if ($request->hasFile('thumbnail_file')) {
            $path = $request->file('thumbnail_file')->store('products/master', 'public');
            $thumbnailUrl = '/storage/'.$path;
        }

        if (empty($thumbnailUrl)) {
            $thumbnailUrl = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80';
        }

        $shop = $request->user()->shop;

        DB::transaction(function () use ($validated, $thumbnailUrl, $shop, $request) {
            // 1. Create in Shared Catalog (democratized for everyone)
            $product = Product::create([
                'created_by' => $request->user()->id,
                'name' => $validated['name'],
                'slug' => Str::slug($validated['name']).'-'.Str::lower(Str::random(4)),
                'sku' => strtoupper($validated['sku']),
                'base_price' => $validated['base_price'],
                'description' => $validated['description'],
                'thumbnail_url' => $thumbnailUrl,
                'is_active' => true,
            ]);

            // 2. Automatically link to the creator's shop
            ShopProduct::create([
                'shop_id' => $shop->id,
                'product_id' => $product->id,
                'custom_price' => null,
                'custom_name' => null,
                'custom_description' => null,
                'custom_thumbnail_url' => null,
                'stock' => $validated['initial_stock'] ?? 10,
                'is_published' => true,
            ]);
        });

        return redirect()->route('merchant.products.index')
            ->with('success', 'Product created and added to both your shop and the shared catalog!');
    }
}
