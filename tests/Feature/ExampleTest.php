<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_redirects_to_shops_index(): void
    {
        $response = $this->get(route('home'));

        $response->assertRedirect(route('shops.index'));
    }

    public function test_shops_index_returns_a_successful_response(): void
    {
        $response = $this->get(route('shops.index'));

        $response->assertOk();
    }
}
