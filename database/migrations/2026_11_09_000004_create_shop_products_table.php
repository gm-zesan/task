<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('shop_products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('shop_id')->constrained('shops')->cascadeOnDelete();
            $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();
            $table->decimal('custom_price', 10, 2)->nullable();
            $table->string('custom_name')->nullable();
            $table->text('custom_description')->nullable();
            $table->string('custom_thumbnail_url', 2048)->nullable();
            $table->integer('stock')->default(0);
            $table->boolean('is_published')->default(true)->index();
            $table->timestamps();

            $table->unique(['shop_id', 'product_id'], 'unique_shop_product');
            $table->index(['shop_id', 'is_published'], 'idx_shop_published');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('shop_products');
    }
};
