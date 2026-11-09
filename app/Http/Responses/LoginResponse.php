<?php

namespace App\Http\Responses;

use App\Enums\UserRole;
use Illuminate\Http\Request;
use Laravel\Fortify\Contracts\LoginResponse as LoginResponseContract;
use Symfony\Component\HttpFoundation\Response;

class LoginResponse implements LoginResponseContract
{
    /**
     * Create an HTTP response that represents the object.
     *
     * @param  Request  $request
     * @return Response
     */
    public function toResponse($request)
    {
        $user = $request->user();

        if (! $user) {
            return redirect()->intended('/');
        }

        return match ($user->role) {
            UserRole::ADMIN->value => redirect()->intended(route('admin.dashboard')),
            UserRole::SHOP_OWNER->value => redirect()->intended(route('merchant.dashboard')),
            default => redirect()->intended(route('dashboard')),
        };
    }
}
