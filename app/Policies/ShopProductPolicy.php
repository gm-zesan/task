<?php

namespace App\Policies;

use App\Models\ShopProduct;
use App\Models\User;

class ShopProductPolicy
{
    /**
     * Determine whether the user can update the shop product listing overrides.
     */
    public function update(User $user, ShopProduct $shopProduct): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        return $user->isShopOwner()
            && $user->shop !== null
            && $user->shop->id === $shopProduct->shop_id;
    }

    /**
     * Determine whether the user can delete the listing from the shop.
     */
    public function delete(User $user, ShopProduct $shopProduct): bool
    {
        return $this->update($user, $shopProduct);
    }
}
