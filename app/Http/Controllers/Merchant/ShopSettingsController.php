<?php

namespace App\Http\Controllers\Merchant;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ShopSettingsController extends Controller
{
    /**
     * Show the shop settings edit view.
     */
    public function edit(Request $request): Response
    {
        $shop = $request->user()->shop;

        return Inertia::render('merchant/settings/index', [
            'shop' => $shop,
        ]);
    }

    /**
     * Update the shop profile and branding.
     */
    public function update(Request $request): RedirectResponse
    {
        $shop = $request->user()->shop;

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'logo_url' => ['nullable', 'string', 'max:2048'],
            'logo_file' => ['nullable', 'image', 'max:2048'],
            'banner_url' => ['nullable', 'string', 'max:2048'],
            'banner_file' => ['nullable', 'image', 'max:4096'],
        ]);

        $logoUrl = $shop->logo_url;
        if ($request->hasFile('logo_file')) {
            $path = $request->file('logo_file')->store('shops/logos', 'public');
            $logoUrl = '/storage/'.$path;
        } elseif (isset($validated['logo_url'])) {
            $logoUrl = $validated['logo_url'];
        }

        $bannerUrl = $shop->banner_url;
        if ($request->hasFile('banner_file')) {
            $path = $request->file('banner_file')->store('shops/banners', 'public');
            $bannerUrl = '/storage/'.$path;
        } elseif (isset($validated['banner_url'])) {
            $bannerUrl = $validated['banner_url'];
        }

        $shop->update([
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'logo_url' => $logoUrl,
            'banner_url' => $bannerUrl,
        ]);

        return back()->with('success', 'Shop settings updated successfully!');
    }
}
