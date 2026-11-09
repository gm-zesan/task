<?php

namespace App\Policies;

use App\Models\Product;
use App\Models\User;

class ProductPolicy
{
    /**
     * Determine whether the user can create catalog products.
     * Both administrators and shop owners can contribute to the shared catalog!
     */
    public function create(User $user): bool
    {
        return $user->isAdmin() || $user->isShopOwner();
    }

    /**
     * Determine whether the user can update master product details.
     */
    public function update(User $user, Product $product): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        return $user->isShopOwner() && $product->created_by === $user->id;
    }

    /**
     * Determine whether the user can delete the master product.
     */
    public function delete(User $user, Product $product): bool
    {
        return $user->isAdmin() && $product->shopProducts()->count() === 0;
    }
}
