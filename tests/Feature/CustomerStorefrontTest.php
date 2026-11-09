<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\Shop;
use App\Models\ShopProduct;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CustomerStorefrontTest extends TestCase
{
    use RefreshDatabase;

    public function test_customer_can_browse_active_shops(): void
    {
        $owner = User::factory()->create(['role' => 'shop_owner']);
        $activeShop = Shop::create([
            'owner_id' => $owner->id,
            'name' => 'Active Boutique',
            'slug' => 'active-boutique',
            'status' => 'active',
        ]);

        $inactiveShop = Shop::create([
            'owner_id' => $owner->id,
            'name' => 'Closed Store',
            'slug' => 'closed-store',
            'status' => 'inactive',
        ]);

        $response = $this->get(route('shops.index'));

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('storefront/shop-index')
            ->has('shops.data', 1)
            ->where('shops.data.0.name', 'Active Boutique')
        );
    }

    public function test_customer_only_sees_products_assigned_to_shop(): void
    {
        $owner = User::factory()->create(['role' => 'shop_owner']);
        $shop = Shop::create([
            'owner_id' => $owner->id,
            'name' => 'Nordic Living',
            'slug' => 'nordic-living',
            'status' => 'active',
        ]);

        $assignedProduct = Product::create([
            'created_by' => $owner->id,
            'name' => 'Assigned Lamp',
            'slug' => 'assigned-lamp',
            'sku' => 'SKU-LAMP-01',
            'base_price' => 100.00,
            'description' => 'A wonderful lamp.',
            'thumbnail_url' => 'https://example.com/lamp.jpg',
            'is_active' => true,
        ]);

        $unassignedProduct = Product::create([
            'created_by' => $owner->id,
            'name' => 'Unassigned Secret Item',
            'slug' => 'unassigned-secret-item',
            'sku' => 'SKU-SECRET-01',
            'base_price' => 500.00,
            'description' => 'Should never be seen by customer.',
            'thumbnail_url' => 'https://example.com/secret.jpg',
            'is_active' => true,
        ]);

        // Attach only the assigned product
        ShopProduct::create([
            'shop_id' => $shop->id,
            'product_id' => $assignedProduct->id,
            'custom_price' => 89.00,
            'custom_name' => 'Nordic Custom Lamp Title',
            'stock' => 10,
            'is_published' => true,
        ]);

        $response = $this->get(route('shops.show', $shop->slug));

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('storefront/shop-show')
            ->has('products.data', 1)
            ->where('products.data.0.effective_name', 'Nordic Custom Lamp Title')
            ->where('products.data.0.effective_price', 89)
        );
    }

    public function test_unassigned_product_returns_404_on_direct_url_access(): void
    {
        $owner = User::factory()->create(['role' => 'shop_owner']);
        $shop = Shop::create([
            'owner_id' => $owner->id,
            'name' => 'Curated Goods',
            'slug' => 'curated-goods',
            'status' => 'active',
        ]);

        $unassignedProduct = Product::create([
            'created_by' => $owner->id,
            'name' => 'Unassigned Ghost Chair',
            'slug' => 'unassigned-ghost-chair',
            'sku' => 'SKU-CHR-99',
            'base_price' => 150.00,
            'description' => 'Unassigned item.',
            'thumbnail_url' => 'https://example.com/chair.jpg',
            'is_active' => true,
        ]);

        // Accessing via shop URL directly
        $response = $this->get("/shops/{$shop->slug}/products/{$unassignedProduct->slug}");

        $response->assertStatus(404);
    }

    public function test_customer_sees_shop_specific_price_and_thumbnail_overrides(): void
    {
        $owner = User::factory()->create(['role' => 'shop_owner']);
        $shop = Shop::create([
            'owner_id' => $owner->id,
            'name' => 'Custom Shop',
            'slug' => 'custom-shop',
            'status' => 'active',
        ]);

        $product = Product::create([
            'created_by' => $owner->id,
            'name' => 'Base Oak Desk',
            'slug' => 'base-oak-desk',
            'sku' => 'SKU-DSK-01',
            'base_price' => 200.00,
            'description' => 'Base description.',
            'thumbnail_url' => 'https://example.com/base-desk.jpg',
            'is_active' => true,
        ]);

        ShopProduct::create([
            'shop_id' => $shop->id,
            'product_id' => $product->id,
            'custom_price' => 175.00,
            'custom_name' => 'Studio Oak Floating Desk',
            'custom_description' => 'Customized studio description.',
            'custom_thumbnail_url' => 'https://example.com/custom-desk.jpg',
            'stock' => 5,
            'is_published' => true,
        ]);

        $response = $this->get("/shops/{$shop->slug}/products/{$product->slug}");

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('storefront/product-show')
            ->where('shopProduct.effective_name', 'Studio Oak Floating Desk')
            ->where('shopProduct.effective_price', 175)
            ->where('shopProduct.effective_thumbnail_url', 'https://example.com/custom-desk.jpg')
            ->where('shopProduct.is_customized', true)
        );
    }
}
