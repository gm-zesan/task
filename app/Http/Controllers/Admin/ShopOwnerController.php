<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Shop;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class ShopOwnerController extends Controller
{
    /**
     * Display a listing of shop owner accounts.
     */
    public function index(Request $request): Response
    {
        $search = $request->query('search');

        $owners = User::query()
            ->where('role', UserRole::SHOP_OWNER->value)
            ->with(['shop:id,owner_id,name,slug,status'])
            ->when($search, function ($q, $search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        $unassignedShops = Shop::whereDoesntHave('owner')->select('id', 'name')->get();

        return Inertia::render('admin/owners/index', [
            'owners' => $owners,
            'unassignedShops' => $unassignedShops,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    /**
     * Create a new shop owner account.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', Password::defaults()],
        ]);

        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'role' => UserRole::SHOP_OWNER->value,
            'password' => Hash::make($validated['password']),
            'email_verified_at' => now(),
        ]);

        return redirect()->route('admin.owners.index')
            ->with('success', "Shop owner account for '{$validated['name']}' created successfully.");
    }

    /**
     * Update an existing shop owner account.
     */
    public function update(Request $request, User $user): RedirectResponse
    {
        if ($user->role !== UserRole::SHOP_OWNER->value) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email,'.$user->id],
            'password' => ['nullable', Password::defaults()],
        ]);

        $user->name = $validated['name'];
        $user->email = $validated['email'];
        if (! empty($validated['password'])) {
            $user->password = Hash::make($validated['password']);
        }
        $user->save();

        return redirect()->route('admin.owners.index')
            ->with('success', "Shop owner '{$user->name}' updated successfully.");
    }

    /**
     * Delete a shop owner account.
     */
    public function destroy(User $user): RedirectResponse
    {
        if ($user->role !== UserRole::SHOP_OWNER->value) {
            abort(403);
        }

        $name = $user->name;
        $user->delete();

        return redirect()->route('admin.owners.index')
            ->with('success', "Shop owner '{$name}' was deleted.");
    }
}
