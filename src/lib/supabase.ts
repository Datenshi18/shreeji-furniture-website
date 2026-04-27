import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ─── Product Type ────────────────────────────────────────────────
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  material: string;
  images: string[];
  featured: boolean;
  created_at?: string;
}

// ─── Helper: normalise the images column ─────────────────────────
// Supabase may store images as a Postgres text[] or a JSON string.
// This helper always returns a clean string[].
function normaliseImages(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === 'string') {
    // handle Postgres array literal  e.g. {img1.webp,img2.webp}
    const cleaned = raw.replace(/[{}\"'[\]]/g, '');
    return cleaned.split(',').map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

// ─── Transform a row from Supabase into our Product type ─────────
function toProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id ?? ''),
    name: String(row.name ?? ''),
    slug: String(row.slug ?? ''),
    category: String(row.category ?? ''),
    description: String(row.description ?? ''),
    material: String(row.material ?? ''),
    images: normaliseImages(row.images),
    featured: Boolean(row.featured),
    created_at: row.created_at ? String(row.created_at) : undefined,
  };
}

// ─── Data Fetching Functions ─────────────────────────────────────

/** Fetch all products */
export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error.message);
    return [];
  }
  return (data ?? []).map(toProduct);
}

/** Fetch only featured products */
export async function getFeaturedProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('featured', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching featured products:', error.message);
    return [];
  }
  return (data ?? []).map(toProduct);
}

/** Fetch newest arrivals (non-featured, most recent first, limit 6) */
export async function getNewArrivals(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(6);

  if (error) {
    console.error('Error fetching new arrivals:', error.message);
    return [];
  }
  return (data ?? []).map(toProduct);
}

/** Fetch a single product by its slug */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error(`Error fetching product "${slug}":`, error.message);
    return null;
  }
  return data ? toProduct(data) : null;
}