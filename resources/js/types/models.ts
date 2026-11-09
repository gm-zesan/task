import type { User } from './auth';

export type UserRole = 'admin' | 'shop_owner' | 'customer';

export interface Shop {
    id: number;
    owner_id: number;
    name: string;
    slug: string;
    description: string | null;
    logo_url: string | null;
    banner_url: string | null;
    status: 'active' | 'inactive';
    owner?: User;
    shop_products_count?: number;
    products_count?: number;
    created_at: string;
    updated_at?: string;
}

export interface Product {
    id: number;
    created_by: number;
    name: string;
    slug: string;
    sku: string;
    base_price: number | string;
    description: string;
    thumbnail_url: string;
    is_active: boolean;
    creator?: User;
    shop_products_count?: number;
    shops_count?: number;
    is_adopted?: boolean;
    created_at: string;
    updated_at?: string;
}

export interface ShopProduct {
    id: number;
    shop_id: number;
    product_id: number;
    custom_price: number | string | null;
    custom_name: string | null;
    custom_description: string | null;
    custom_thumbnail_url: string | null;
    stock: number;
    is_published: boolean;

    // Computed Attributes
    effective_price: number;
    effective_name: string;
    effective_description: string;
    effective_thumbnail_url: string;
    is_customized: boolean;

    product: Product;
    shop?: Shop;
    created_at: string;
    updated_at?: string;
}

export interface PaginatedData<T> {
    data: T[];
    current_page: number;
    first_page_url: string;
    from: number | null;
    last_page: number;
    last_page_url: string;
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number;
}
