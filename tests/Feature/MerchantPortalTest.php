<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\Shop;
use App\Models\ShopProduct;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MerchantPortalTest extends TestCase
{
    use RefreshDatabase;

    public function test_merchant_can_visit_dashboard_with_listings(): void
    {
        $owner = User::factory()->create(['role' => 'shop_owner']);
        $shop = Shop::create([
            'owner_id' => $owner->id,
            'name' => 'Elena Goods',
            'slug' => 'elena-goods',
            'status' => 'active',
        ]);

        $product = Product::create([
            'created_by' => $owner->id,
            'name' => 'Ceramic Mug',
            'slug' => 'ceramic-mug',
            'sku' => 'SKU-MUG-01',
            'base_price' => 25.00,
            'description' => 'A nice mug.',
            'thumbnail_url' => 'https://example.com/mug.jpg',
            'is_active' => true,
        ]);

        ShopProduct::create([
            'shop_id' => $shop->id,
            'product_id' => $product->id,
            'custom_price' => null,
            'custom_description' => null, // tests fallback to product description
            'stock' => 10,
            'is_published' => true,
        ]);

        $this->actingAs($owner);

        $response = $this->get(route('merchant.dashboard'));
        $response->assertStatus(200);
    }

    public function test_merchant_can_browse_shared_catalog_and_adopt_product(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $owner = User::factory()->create(['role' => 'shop_owner']);

        $shop = Shop::create([
            'owner_id' => $owner->id,
            'name' => 'Elena Goods',
            'slug' => 'elena-goods',
            'status' => 'active',
        ]);

        $adminProduct = Product::create([
            'created_by' => $admin->id,
            'name' => 'Minimalist Teapot',
            'slug' => 'minimalist-teapot',
            'sku' => 'SKU-TPT-01',
            'base_price' => 60.00,
            'description' => 'Fine ceramic teapot.',
            'thumbnail_url' => 'https://example.com/teapot.jpg',
            'is_active' => true,
        ]);

        $this->actingAs($owner);

        // Can browse catalog
        $response = $this->get(route('merchant.catalog.index'));
        $response->assertStatus(200);
        $response->assertSee('Minimalist Teapot');

        // Can adopt product
        $adoptResponse = $this->post(route('merchant.catalog.adopt'), [
            'product_id' => $adminProduct->id,
        ]);

        $adoptResponse->assertRedirect();
        $this->assertDatabaseHas('shop_products', [
            'shop_id' => $shop->id,
            'product_id' => $adminProduct->id,
            'custom_price' => null, // Defaults to null
        ]);
    }

    public function test_merchant_can_modify_shop_overrides_without_affecting_master_catalog(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $owner = User::factory()->create(['role' => 'shop_owner']);

        $shop = Shop::create([
            'owner_id' => $owner->id,
            'name' => 'Boutique One',
            'slug' => 'boutique-one',
            'status' => 'active',
        ]);

        $masterProduct = Product::create([
            'created_by' => $admin->id,
            'name' => 'Master Table',
            'slug' => 'master-table',
            'sku' => 'SKU-TBL-01',
            'base_price' => 300.00,
            'description' => 'Master description.',
            'thumbnail_url' => 'https://example.com/master-table.jpg',
            'is_active' => true,
        ]);

        $listing = ShopProduct::create([
            'shop_id' => $shop->id,
            'product_id' => $masterProduct->id,
            'stock' => 10,
            'is_published' => true,
        ]);

        $this->actingAs($owner);

        $response = $this->put(route('merchant.products.update', $listing->id), [
            'custom_price' => 249.99,
            'custom_name' => 'Boutique Walnut Dining Table',
            'custom_description' => 'Specially hand-waxed in our workshop.',
            'custom_thumbnail_url' => 'https://example.com/boutique-table.jpg',
            'stock' => 8,
            'is_published' => true,
        ]);

        $response->assertRedirect(route('merchant.products.index'));

        // Listing has overrides
        $this->assertDatabaseHas('shop_products', [
            'id' => $listing->id,
            'custom_price' => 249.99,
            'custom_name' => 'Boutique Walnut Dining Table',
        ]);

        // Master product in shared catalog remains strictly untouched!
        $this->assertDatabaseHas('products', [
            'id' => $masterProduct->id,
            'base_price' => 300.00,
            'name' => 'Master Table',
            'description' => 'Master description.',
        ]);
    }

    public function test_product_created_by_merchant_enters_shared_catalog_and_own_shop(): void
    {
        $owner = User::factory()->create(['role' => 'shop_owner']);
        $shop = Shop::create([
            'owner_id' => $owner->id,
            'name' => 'Craft Studio',
            'slug' => 'craft-studio',
            'status' => 'active',
        ]);

        $this->actingAs($owner);

        $response = $this->post(route('merchant.catalog.store'), [
            'name' => 'Handcrafted Brass Bell',
            'sku' => 'CRF-BEL-001',
            'base_price' => 45.00,
            'description' => 'Tuneful meditation bell.',
            'thumbnail_url' => 'https://example.com/bell.jpg',
            'initial_stock' => 20,
        ]);

        $response->assertRedirect(route('merchant.products.index'));

        // Product is in the master shared catalog
        $this->assertDatabaseHas('products', [
            'sku' => 'CRF-BEL-001',
            'created_by' => $owner->id,
            'base_price' => 45.00,
        ]);

        // And automatically listed in the creator's shop
        $product = Product::where('sku', 'CRF-BEL-001')->first();
        $this->assertDatabaseHas('shop_products', [
            'shop_id' => $shop->id,
            'product_id' => $product->id,
            'stock' => 20,
        ]);
    }

    public function test_merchant_cannot_edit_another_shops_listing(): void
    {
        $owner1 = User::factory()->create(['role' => 'shop_owner']);
        $owner2 = User::factory()->create(['role' => 'shop_owner']);

        $shop1 = Shop::create([
            'owner_id' => $owner1->id,
            'name' => 'Shop 1',
            'slug' => 'shop-1',
            'status' => 'active',
        ]);

        $shop2 = Shop::create([
            'owner_id' => $owner2->id,
            'name' => 'Shop 2',
            'slug' => 'shop-2',
            'status' => 'active',
        ]);

        $product = Product::create([
            'created_by' => $owner1->id,
            'name' => 'Chair',
            'slug' => 'chair',
            'sku' => 'CHR-01',
            'base_price' => 50.00,
            'description' => 'Chair desc.',
            'thumbnail_url' => 'https://example.com/chair.jpg',
            'is_active' => true,
        ]);

        $listingForShop2 = ShopProduct::create([
            'shop_id' => $shop2->id,
            'product_id' => $product->id,
            'stock' => 5,
            'is_published' => true,
        ]);

        // Log in as Owner 1 and attempt to modify Owner 2's listing
        $this->actingAs($owner1);

        $response = $this->put(route('merchant.products.update', $listingForShop2->id), [
            'custom_price' => 10.00,
            'stock' => 1,
            'is_published' => true,
        ]);

        $response->assertStatus(403);
    }
}
