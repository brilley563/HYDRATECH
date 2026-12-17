import { supabase } from '@/lib/supabase';

export interface ShopProduct {
  id: string;
  title: string;
  slug: string | null;
  summary: string | null;
  description: string | null;
  imageUrl: string | null;
  price: number;
  currency: string;
  status: string;
  is_on_sale: boolean;
  is_deleted: boolean;
}

interface ProductRow {
  id: string;
  title: string;
  slug: string | null;
  summary: string | null;
  description: string | null;
  image_url: string | null;
  current_price: string | number;
  currency: string;
  status: string;
  is_on_sale: boolean;
  is_deleted: boolean;
  display_order: number;
}

export async function fetchOnSaleProducts(): Promise<ShopProduct[]> {
  const { data, error } = await supabase
    .from('products')
    .select(
      'id,title,slug,summary,description,image_url,current_price,currency,status,is_on_sale,is_deleted,display_order',
    )
    .eq('status', 'published')
    .eq('is_on_sale', true)
    .eq('is_deleted', false)
    .order('display_order', { ascending: true });

  if (error) throw new Error(error.message);

  return ((data ?? []) as ProductRow[]).map((row) => ({
    id: row.id,
    title: row.title,
    slug: row.slug,
    summary: row.summary,
    description: row.description,
    imageUrl: row.image_url,
    price: Number(row.current_price),
    currency: row.currency || 'KES',
    status: row.status,
    is_on_sale: row.is_on_sale,
    is_deleted: row.is_deleted,
  }));
}

export function formatPrice(value: number, currency: string): string {
  try {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency,
      maximumFractionDigits: value % 1 === 0 ? 0 : 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toFixed(2)}`;
  }
}