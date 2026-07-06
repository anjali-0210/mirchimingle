export interface Branch {
  id: number; name: string; slug: string; city?: string; address?: string;
  delivery_charge: number; min_order_amount?: number;
  is_online: boolean; is_open_now?: boolean; distance_km?: number;
}
export interface Category { id: number; name: string; slug: string; image?: string; }
export interface ProductVariant { id: number; name: string; price_modifier: number; is_default: boolean; }
export interface ProductAddon { id: number; group: string; name: string; price: number; is_multiple: boolean; }
export interface ProductImage { id: number; path: string; sort_order: number; }
export interface Product {
  id: number; name: string; slug: string; image?: string; description?: string;
  price: number; discount: number; effective_price?: number;
  preparation_time?: number; food_type: "veg" | "non_veg" | "egg";
  category?: Category;
  variants?: ProductVariant[];
  addons?: ProductAddon[];
  images?: ProductImage[];
}
export interface Quote {
  lines: any[]; items_total: number; discount_total: number;
  tax_total: number; delivery_charge: number; tip_amount: number; grand_total: number;
}
export interface Order {
  id: number; order_number: string; status: string; type: string;
  grand_total: number; items?: any[]; branch?: Branch; placed_at?: string; eta_minutes?: number;
}
export const isCustomizable = (p: Product) =>
  (p.variants?.length ?? 0) > 0 || (p.addons?.length ?? 0) > 0;
