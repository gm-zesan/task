<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Shop;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ShopController extends Controller
{
    /**
     * Display a listing of all shops for administration.
     */
    public function index(Request $request): Response
    {
        $search = $request->query('search');
        $status = $request->query('status');

        $shops = Shop::query()
            ->with(['owner:id,name,email'])
            ->withCount('shopProducts')
            ->when($search, function ($q, $search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('slug', 'like', "%{$search}%");
            })
            ->when($status, function ($q, $status) {
                $q->where('status', $status);
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        $availableOwners = User::where('role', UserRole::SHOP_OWNER->value)
            ->select('id', 'name', 'email')
            ->get();

        return Inertia::render('admin/shops/index', [
            'shops' => $shops,
            'availableOwners' => $availableOwners,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    /**
     * Store a newly created shop.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'owner_id' => ['required', 'exists:users,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:shops,slug'],
            'description' => ['nullable', 'string'],
            'status' => ['required', 'in:active,inactive'],
            'logo_url' => ['nullable', 'string', 'max:2048'],
            'banner_url' => ['nullable', 'string', 'max:2048'],
        ]);

        $slug = ! empty($validated['slug'])
            ? Str::slug($validated['slug'])
            : Str::slug($validated['name']);

        // Ensure unique slug
        if (Shop::where('slug', $slug)->exists()) {
            $slug .= '-'.Str::lower(Str::random(4));
        }

        Shop::create([
            'owner_id' => $validated['owner_id'],
            'name' => $validated['name'],
            'slug' => $slug,
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'],
            'logo_url' => (! empty($validated['logo_url'])) ? $validated['logo_url'] : 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=240&auto=format&fit=crop&q=80',
            'banner_url' => (! empty($validated['banner_url'])) ? $validated['banner_url'] : 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&auto=format&fit=crop&q=80',
        ]);

        return redirect()->route('admin.shops.index')
            ->with('success', "Shop '{$validated['name']}' created successfully.");
    }

    /**
     * Update an existing shop.
     */
    public function update(Request $request, Shop $shop): RedirectResponse
    {
        $validated = $request->validate([
            'owner_id' => ['required', 'exists:users,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', 'unique:shops,slug,'.$shop->id],
            'description' => ['nullable', 'string'],
            'status' => ['required', 'in:active,inactive'],
            'logo_url' => ['nullable', 'string', 'max:2048'],
            'banner_url' => ['nullable', 'string', 'max:2048'],
        ]);

        $shop->update([
            'owner_id' => $validated['owner_id'],
            'name' => $validated['name'],
            'slug' => Str::slug($validated['slug']),
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'],
            'logo_url' => $validated['logo_url'] ?? $shop->logo_url,
            'banner_url' => $validated['banner_url'] ?? $shop->banner_url,
        ]);

        return redirect()->route('admin.shops.index')
            ->with('success', "Shop '{$shop->name}' updated successfully.");
    }

    /**
     * Remove the specified shop from storage.
     */
    public function destroy(Shop $shop): RedirectResponse
    {
        $name = $shop->name;
        $shop->delete();

        return redirect()->route('admin.shops.index')
            ->with('success', "Shop '{$name}' was deleted.");
    }
}
