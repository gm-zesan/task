<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. System Administrator
        User::updateOrCreate(
            ['email' => 'admin@ecommerce.test'],
            [
                'name' => 'System Administrator',
                'role' => UserRole::ADMIN->value,
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        // 2. Shop Owner 1 (Lumina Studio)
        User::updateOrCreate(
            ['email' => 'owner1@ecommerce.test'],
            [
                'name' => 'Elena Rostova',
                'role' => UserRole::SHOP_OWNER->value,
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        // 3. Shop Owner 2 (Artisan Living)
        User::updateOrCreate(
            ['email' => 'owner2@ecommerce.test'],
            [
                'name' => 'Marcus Vance',
                'role' => UserRole::SHOP_OWNER->value,
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        // 4. Customer
        User::updateOrCreate(
            ['email' => 'customer@ecommerce.test'],
            [
                'name' => 'Sophia Chen',
                'role' => UserRole::CUSTOMER->value,
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );
    }
}
