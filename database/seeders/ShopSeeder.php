<?php

namespace Database\Seeders;

use App\Models\Shop;
use App\Models\User;
use Illuminate\Database\Seeder;

class ShopSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $owner1 = User::where('email', 'owner1@ecommerce.test')->firstOrFail();
        $owner2 = User::where('email', 'owner2@ecommerce.test')->firstOrFail();

        // Shop 1: Lumina Studio
        Shop::updateOrCreate(
            ['slug' => 'lumina-studio'],
            [
                'owner_id' => $owner1->id,
                'name' => 'Lumina Studio',
                'description' => 'Architectural lighting, sculptural objects, and minimalist lifestyle essentials engineered for modern spaces.',
                'logo_url' => 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=240&auto=format&fit=crop&q=80',
                'banner_url' => 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&auto=format&fit=crop&q=80',
                'status' => 'active',
            ]
        );

        // Shop 2: Artisan Living
        Shop::updateOrCreate(
            ['slug' => 'artisan-living'],
            [
                'owner_id' => $owner2->id,
                'name' => 'Artisan Living',
                'description' => 'Handcrafted ceramics, organic natural textiles, and slow-crafted home goods made by independent master makers.',
                'logo_url' => 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=240&auto=format&fit=crop&q=80',
                'banner_url' => 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&auto=format&fit=crop&q=80',
                'status' => 'active',
            ]
        );
    }
}
