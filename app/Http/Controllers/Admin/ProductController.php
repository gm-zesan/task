<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /**
     * Display a listing of master catalog products for administration.
     */
    public function index(Request $request): Response
    {
        $search = $request->query('search');

        $products = Product::query()
            ->with(['creator:id,name,role'])
            ->withCount('shopProducts')
            ->when($search, function ($q, $search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('admin/products/index', [
            'products' => $products,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    /**
     * Store a new master catalog product created by admin.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'sku' => ['required', 'string', 'max:100', 'unique:products,sku'],
            'base_price' => ['required', 'numeric', 'min:0.01'],
            'description' => ['required', 'string'],
            'thumbnail_url' => ['nullable', 'string', 'max:2048'],
            'thumbnail_file' => ['nullable', 'image', 'max:3072'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $thumbnail = $validated['thumbnail_url'] ?? null;
        if ($request->hasFile('thumbnail_file')) {
            $path = $request->file('thumbnail_file')->store('products/master', 'public');
            $thumbnail = '/storage/'.$path;
        }

        if (empty($thumbnail)) {
            $thumbnail = 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&auto=format&fit=crop&q=80';
        }

        Product::create([
            'created_by' => $request->user()->id,
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']).'-'.Str::lower(Str::random(4)),
            'sku' => strtoupper($validated['sku']),
            'base_price' => $validated['base_price'],
            'description' => $validated['description'],
            'thumbnail_url' => $thumbnail,
            'is_active' => $validated['is_active'] ?? true,
        ]);

        return redirect()->route('admin.products.index')
            ->with('success', "Master product '{$validated['name']}' created in shared catalog.");
    }

    /**
     * Update an existing master catalog product.
     */
    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'sku' => ['required', 'string', 'max:100', 'unique:products,sku,'.$product->id],
            'base_price' => ['required', 'numeric', 'min:0.01'],
            'description' => ['required', 'string'],
            'thumbnail_url' => ['nullable', 'string', 'max:2048'],
            'thumbnail_file' => ['nullable', 'image', 'max:3072'],
            'is_active' => ['required', 'boolean'],
        ]);

        $thumbnail = $product->thumbnail_url;
        if ($request->hasFile('thumbnail_file')) {
            $path = $request->file('thumbnail_file')->store('products/master', 'public');
            $thumbnail = '/storage/'.$path;
        } elseif (! empty($validated['thumbnail_url'])) {
            $thumbnail = $validated['thumbnail_url'];
        }

        $product->update([
            'name' => $validated['name'],
            'sku' => strtoupper($validated['sku']),
            'base_price' => $validated['base_price'],
            'description' => $validated['description'],
            'thumbnail_url' => $thumbnail,
            'is_active' => $validated['is_active'],
        ]);

        return redirect()->route('admin.products.index')
            ->with('success', "Catalog product '{$product->name}' updated.");
    }

    /**
     * Remove the product from the master catalog.
     */
    public function destroy(Product $product): RedirectResponse
    {
        $activeListings = $product->shopProducts()->count();
        if ($activeListings > 0) {
            return back()->with('error', "Cannot delete product. It is currently listed in {$activeListings} shop(s). Deactivate it instead.");
        }

        $name = $product->name;
        $product->delete();

        return redirect()->route('admin.products.index')
            ->with('success', "Product '{$name}' deleted from catalog.");
    }
}
