<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ShopProduct extends Model
{
    use HasFactory;

    protected $fillable = [
        'shop_id',
        'product_id',
        'custom_price',
        'custom_name',
        'custom_description',
        'custom_thumbnail_url',
        'stock',
        'is_published',
    ];

    protected $casts = [
        'custom_price' => 'decimal:2',
        'stock' => 'integer',
        'is_published' => 'boolean',
    ];

    protected $appends = [
        'effective_price',
        'effective_name',
        'effective_description',
        'effective_thumbnail_url',
        'is_customized',
    ];

    public function shop(): BelongsTo
    {
        return $this->belongsTo(Shop::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function getEffectivePriceAttribute(): float
    {
        return (float) ($this->custom_price ?? $this->product?->base_price ?? 0);
    }

    public function getEffectiveNameAttribute(): string
    {
        return (string) ($this->custom_name ?? $this->product?->name ?? '');
    }

    public function getEffectiveDescriptionAttribute(): ?string
    {
        return $this->custom_description ?? $this->product?->description ?? '';
    }

    public function getEffectiveThumbnailUrlAttribute(): string
    {
        return (string) ($this->custom_thumbnail_url ?? $this->product?->thumbnail_url ?? '');
    }

    public function getIsCustomizedAttribute(): bool
    {
        return ! is_null($this->custom_price)
            || ! is_null($this->custom_name)
            || ! is_null($this->custom_description)
            || ! is_null($this->custom_thumbnail_url);
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('is_published', true);
    }

    public function scopeForShop(Builder $query, int $shopId): Builder
    {
        return $query->where('shop_id', $shopId);
    }
}
