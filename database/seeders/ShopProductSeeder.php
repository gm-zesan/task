<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Shop;
use App\Models\ShopProduct;
use Illuminate\Database\Seeder;

class ShopProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $lumina = Shop::where('slug', 'lumina-studio')->firstOrFail();
        $artisan = Shop::where('slug', 'artisan-living')->firstOrFail();

        // 1. Lumina Studio Listings
        $vase = Product::where('sku', 'CAT-CER-001')->firstOrFail();
        $lamp = Product::where('sku', 'CAT-LMP-002')->firstOrFail();
        $incense = Product::where('sku', 'CAT-BRS-003')->firstOrFail();
        $carafe = Product::where('sku', 'CAT-GLS-006')->firstOrFail();
        $pendant = Product::where('sku', 'LUM-LGT-001')->firstOrFail();
        $planter = Product::where('sku', 'LUM-PLT-002')->firstOrFail();

        // Lumina: Ceramic Vase (Custom Discounted Price Override: $39.00 vs MSRP $48.00)
        ShopProduct::updateOrCreate(
            ['shop_id' => $lumina->id, 'product_id' => $vase->id],
            [
                'custom_price' => 39.00,
                'custom_name' => 'Lumina Nordic Chalk Ceramic Vase',
                'custom_description' => 'Exclusively curated by Lumina Studio. Hand-inspected and paired with our signature linen dust bag.',
                'custom_thumbnail_url' => null, // Falls back to product master photo
                'stock' => 15,
                'is_published' => true,
            ]
        );

        // Lumina: Oak Lamp (Custom Title & Custom Studio Photograph Override)
        ShopProduct::updateOrCreate(
            ['shop_id' => $lumina->id, 'product_id' => $lamp->id],
            [
                'custom_price' => 119.00, // Special price
                'custom_name' => 'Lumina Architectural Oak Ambient Lamp',
                'custom_description' => null, // Falls back to catalog description
                'custom_thumbnail_url' => 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80', // Custom studio photo
                'stock' => 8,
                'is_published' => true,
            ]
        );

        // Lumina: Brass Incense Burner (No overrides - pure catalog fallback)
        ShopProduct::updateOrCreate(
            ['shop_id' => $lumina->id, 'product_id' => $incense->id],
            [
                'custom_price' => null,
                'custom_name' => null,
                'custom_description' => null,
                'custom_thumbnail_url' => null,
                'stock' => 25,
                'is_published' => true,
            ]
        );

        // Lumina: Fluted Carafe (Catalog fallback)
        ShopProduct::updateOrCreate(
            ['shop_id' => $lumina->id, 'product_id' => $carafe->id],
            [
                'custom_price' => null,
                'custom_name' => null,
                'custom_description' => null,
                'custom_thumbnail_url' => null,
                'stock' => 12,
                'is_published' => true,
            ]
        );

        // Lumina: Own created products listed in own store
        ShopProduct::updateOrCreate(
            ['shop_id' => $lumina->id, 'product_id' => $pendant->id],
            [
                'custom_price' => 165.00, // Studio discount
                'custom_name' => null,
                'custom_description' => null,
                'custom_thumbnail_url' => null,
                'stock' => 10,
                'is_published' => true,
            ]
        );

        ShopProduct::updateOrCreate(
            ['shop_id' => $lumina->id, 'product_id' => $planter->id],
            [
                'custom_price' => null,
                'custom_name' => null,
                'custom_description' => null,
                'custom_thumbnail_url' => null,
                'stock' => 30,
                'is_published' => true,
            ]
        );

        // 2. Artisan Living Listings
        $bowl = Product::where('sku', 'ART-BWL-001')->firstOrFail();
        $mat = Product::where('sku', 'ART-LTR-002')->firstOrFail();
        $teapot = Product::where('sku', 'ART-TEA-003')->firstOrFail();
        $drip = Product::where('sku', 'CAT-KTC-007')->firstOrFail();

        // Artisan: Adopts the SAME Ceramic Vase that Lumina also sells, but at $45.00!
        ShopProduct::updateOrCreate(
            ['shop_id' => $artisan->id, 'product_id' => $vase->id],
            [
                'custom_price' => 45.00,
                'custom_name' => 'Wabi-Sabi Stoneware Vase',
                'custom_description' => 'Sourced directly for the Artisan Living earth collection. Ideal for dried botanicals and eucalyptus.',
                'custom_thumbnail_url' => null,
                'stock' => 7,
                'is_published' => true,
            ]
        );

        // Artisan: Adopts the Architectural Pendant Light created by Lumina Studio!
        // Demonstrating that products created by one shop owner are available in shared catalog for others!
        ShopProduct::updateOrCreate(
            ['shop_id' => $artisan->id, 'product_id' => $pendant->id],
            [
                'custom_price' => 175.00, // Keeps base price
                'custom_name' => 'Minimalist Spun Pendant Shade',
                'custom_description' => null,
                'custom_thumbnail_url' => null,
                'stock' => 4,
                'is_published' => true,
            ]
        );

        // Artisan: Own products
        ShopProduct::updateOrCreate(
            ['shop_id' => $artisan->id, 'product_id' => $bowl->id],
            [
                'custom_price' => null,
                'custom_name' => null,
                'custom_description' => null,
                'custom_thumbnail_url' => null,
                'stock' => 14,
                'is_published' => true,
            ]
        );

        ShopProduct::updateOrCreate(
            ['shop_id' => $artisan->id, 'product_id' => $mat->id],
            [
                'custom_price' => 89.00,
                'custom_name' => null,
                'custom_description' => null,
                'custom_thumbnail_url' => null,
                'stock' => 20,
                'is_published' => true,
            ]
        );

        ShopProduct::updateOrCreate(
            ['shop_id' => $artisan->id, 'product_id' => $teapot->id],
            [
                'custom_price' => null,
                'custom_name' => null,
                'custom_description' => null,
                'custom_thumbnail_url' => null,
                'stock' => 6,
                'is_published' => true,
            ]
        );

        ShopProduct::updateOrCreate(
            ['shop_id' => $artisan->id, 'product_id' => $drip->id],
            [
                'custom_price' => null,
                'custom_name' => null,
                'custom_description' => null,
                'custom_thumbnail_url' => null,
                'stock' => 18,
                'is_published' => true,
            ]
        );
    }
}
