<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Shop;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ShopDirectoryController extends Controller
{
    /**
     * Display a listing of all active shops.
     */
    public function index(Request $request): Response
    {
        $search = $request->query('search');

        $shops = Shop::query()
            ->active()
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->withCount(['shopProducts' => function ($query) {
                $query->where('is_published', true)
                    ->whereHas('product', fn ($q) => $q->where('is_active', true));
            }])
            ->with(['owner:id,name'])
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('storefront/shop-index', [
            'shops' => $shops,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }
}
