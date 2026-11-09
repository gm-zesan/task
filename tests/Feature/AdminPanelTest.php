<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\Shop;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminPanelTest extends TestCase
{
    use RefreshDatabase;

    public function test_non_admin_cannot_access_admin_dashboard(): void
    {
        $customer = User::factory()->create(['role' => 'customer']);

        $this->actingAs($customer);
        $response = $this->get(route('admin.dashboard'));
        $response->assertStatus(403);
    }

    public function test_admin_can_create_and_manage_shops(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $owner = User::factory()->create(['role' => 'shop_owner']);

        $this->actingAs($admin);

        // Create Shop
        $response = $this->post(route('admin.shops.store'), [
            'owner_id' => $owner->id,
            'name' => 'Apex Design Studio',
            'slug' => 'apex-design-studio',
            'description' => 'Apex modern aesthetic.',
            'status' => 'active',
        ]);

        $response->assertRedirect(route('admin.shops.index'));
        $this->assertDatabaseHas('shops', [
            'name' => 'Apex Design Studio',
            'owner_id' => $owner->id,
        ]);

        $shop = Shop::where('slug', 'apex-design-studio')->first();

        // Update Shop
        $updateResponse = $this->put(route('admin.shops.update', $shop->id), [
            'owner_id' => $owner->id,
            'name' => 'Apex Architecture Studio',
            'slug' => 'apex-architecture-studio',
            'status' => 'inactive',
        ]);

        $updateResponse->assertRedirect(route('admin.shops.index'));
        $this->assertDatabaseHas('shops', [
            'id' => $shop->id,
            'name' => 'Apex Architecture Studio',
            'status' => 'inactive',
        ]);

        // Delete Shop
        $deleteResponse = $this->delete(route('admin.shops.destroy', $shop->id));
        $deleteResponse->assertRedirect(route('admin.shops.index'));
        $this->assertDatabaseMissing('shops', ['id' => $shop->id]);
    }

    public function test_admin_can_manage_master_catalog_products(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin);

        // Create Master Product
        $response = $this->post(route('admin.products.store'), [
            'name' => 'Admin Sculptural Bowl',
            'sku' => 'ADM-BWL-01',
            'base_price' => 110.00,
            'description' => 'Fine bowl.',
            'thumbnail_url' => 'https://example.com/bowl.jpg',
            'is_active' => true,
        ]);

        $response->assertRedirect(route('admin.products.index'));
        $this->assertDatabaseHas('products', [
            'sku' => 'ADM-BWL-01',
            'created_by' => $admin->id,
            'base_price' => 110.00,
        ]);

        $product = Product::where('sku', 'ADM-BWL-01')->first();

        // Update Master Product
        $updateResponse = $this->put(route('admin.products.update', $product->id), [
            'name' => 'Admin Sculptural Ceramic Bowl',
            'sku' => 'ADM-BWL-01',
            'base_price' => 125.00,
            'description' => 'Updated description.',
            'is_active' => true,
        ]);

        $updateResponse->assertRedirect(route('admin.products.index'));
        $this->assertDatabaseHas('products', [
            'id' => $product->id,
            'name' => 'Admin Sculptural Ceramic Bowl',
            'base_price' => 125.00,
        ]);
    }

    public function test_admin_can_provision_shop_owner_account(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin);

        $response = $this->post(route('admin.owners.store'), [
            'name' => 'Julian Croft',
            'email' => 'julian@merchant.test',
            'password' => 'secret12345',
        ]);

        $response->assertRedirect(route('admin.owners.index'));
        $this->assertDatabaseHas('users', [
            'email' => 'julian@merchant.test',
            'name' => 'Julian Croft',
            'role' => 'shop_owner',
        ]);
    }
}
