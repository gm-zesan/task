<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductCatalogSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = User::where('email', 'admin@ecommerce.test')->firstOrFail();
        $owner1 = User::where('email', 'owner1@ecommerce.test')->firstOrFail();
        $owner2 = User::where('email', 'owner2@ecommerce.test')->firstOrFail();

        $catalog = [
            // Admin Created Products (Platform Master Curated)
            [
                'created_by' => $admin->id,
                'name' => 'Minimalist Matte Ceramic Vase',
                'sku' => 'CAT-CER-001',
                'base_price' => 48.00,
                'description' => 'Wheel-thrown stoneware vase with a tactile matte chalk glaze. Designed for single floral stems or as a standalone architectural centerpiece.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $admin->id,
                'name' => 'Solid White Oak Desk Lamp',
                'sku' => 'CAT-LMP-002',
                'base_price' => 125.00,
                'description' => 'Precision-milled American white oak with integrated touch-dimming warm LED light strip and braided cotton cable.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $admin->id,
                'name' => 'Cast Brass Incense Burner',
                'sku' => 'CAT-BRS-003',
                'base_price' => 38.00,
                'description' => 'Heavy solid cast brass dish with precision-drilled center well. Naturally patinates over time through use.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $admin->id,
                'name' => 'Raw Linen Bedding Set (Queen)',
                'sku' => 'CAT-LIN-004',
                'base_price' => 195.00,
                'description' => 'Woven from 100% French flax linen. Garment pre-washed for effortless drape, breathable warmth, and lived-in softness.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $admin->id,
                'name' => 'Sculptural Teak Wood Stool',
                'sku' => 'CAT-FUR-005',
                'base_price' => 240.00,
                'description' => 'Carved from a single reclaimed teak root block. Functions equally well as an occasional seat, side table, or gallery pedestal.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $admin->id,
                'name' => 'Fluted Amber Glass Carafe & Tumbler',
                'sku' => 'CAT-GLS-006',
                'base_price' => 62.00,
                'description' => 'Hand-blown borosilicate fluted glass bedside carafe set in warm honey amber. Nesting tumbler doubles as a dust-free lid.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $admin->id,
                'name' => 'Matte Black Ceramic Coffee Dripper',
                'sku' => 'CAT-KTC-007',
                'base_price' => 42.00,
                'description' => 'V60 geometric dripper cast in thermal stoneware. Features spiral interior ribs engineered for optimal extraction rates.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $admin->id,
                'name' => 'Brushed Titanium Desk Organizer',
                'sku' => 'CAT-DSK-008',
                'base_price' => 85.00,
                'description' => 'CNC machined from aircraft-grade aerospace titanium with micro-bead blasted matte finish and felt base pad.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1585336261026-68007a82fa2c?w=800&auto=format&fit=crop&q=80',
            ],

            // Products Contributed by Shop Owner 1 (Elena - Lumina Studio)
            [
                'created_by' => $owner1->id,
                'name' => 'Architectural Pendant Light (Nordic Grey)',
                'sku' => 'LUM-LGT-001',
                'base_price' => 175.00,
                'description' => 'Spun aluminum pendant shade with matte powder-coated textured finish. Includes ceiling canopy and woven cord.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $owner1->id,
                'name' => 'Modular Concrete Planter Cube',
                'sku' => 'LUM-PLT-002',
                'base_price' => 54.00,
                'description' => 'Cast architectural lightweight concrete with drainage reservoir and cork feet to protect surfaces.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $owner1->id,
                'name' => 'Monochrome Merino Wool Throw',
                'sku' => 'LUM-TEX-003',
                'base_price' => 135.00,
                'description' => 'Ultra-fine Australian merino wool jacquard-woven in a subtle two-tone geometric grid with fringed edges.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=80',
            ],

            // Products Contributed by Shop Owner 2 (Marcus - Artisan Living)
            [
                'created_by' => $owner2->id,
                'name' => 'Hand-Turned Walnut Wood Salad Bowl',
                'sku' => 'ART-BWL-001',
                'base_price' => 110.00,
                'description' => 'Turned on a lathe from sustainably harvested Missouri walnut timber. Finished with food-safe organic beeswax.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $owner2->id,
                'name' => 'Vegetable Tanned Leather Desk Mat',
                'sku' => 'ART-LTR-002',
                'base_price' => 95.00,
                'description' => 'Full-grain Italian harness leather measuring 90x40cm. Burnished edges with water-resistant carnauba wax seal.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $owner2->id,
                'name' => 'Speckled Stoneware Teapot (750ml)',
                'sku' => 'ART-TEA-003',
                'base_price' => 78.00,
                'description' => 'Wood-fired ceramic teapot with bent bamboo handle and stainless steel loose leaf tea strainer.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&auto=format&fit=crop&q=80',
            ],

            // Unassigned Catalog Items (To test that unassigned items NEVER leak to customers!)
            [
                'created_by' => $admin->id,
                'name' => 'Cast Iron Pouring Kettle (Unassigned Master Item)',
                'sku' => 'CAT-KTL-999',
                'base_price' => 140.00,
                'description' => 'Traditional Japanese Nambu cast iron kettle with enamel interior. A master catalog item not yet adopted by any shop.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&auto=format&fit=crop&q=80',
            ],
            [
                'created_by' => $admin->id,
                'name' => 'Smoked Oak Wall Clock (Unassigned Master Item)',
                'sku' => 'CAT-CLK-999',
                'base_price' => 88.00,
                'description' => 'Silent continuous sweep quartz mechanism set inside a smoked European oak turned casing.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&auto=format&fit=crop&q=80',
            ],
        ];

        foreach ($catalog as $item) {
            Product::updateOrCreate(
                ['sku' => $item['sku']],
                [
                    'created_by' => $item['created_by'],
                    'name' => $item['name'],
                    'slug' => Str::slug($item['name']),
                    'base_price' => $item['base_price'],
                    'description' => $item['description'],
                    'thumbnail_url' => $item['thumbnail_url'],
                    'is_active' => true,
                ]
            );
        }
    }
}
