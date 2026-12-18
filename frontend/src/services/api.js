
const API_URL = import.meta.env.VITE_API_URL ||
  'https://fuzzy-goggles-pj5vvv6xqrqwf7w96-8000.app.github.dev/api';

// Mengambil seluruh produk
export async function getProducts() {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error('Gagal mengambil data produk');
  }

  const result = await response.json();

  return result.data;
}

// Mengambil seluruh kategori
export async function getCategories() {
  const response = await fetch(`${API_URL}/categories`);

  if (!response.ok) {
    throw new Error('Gagal mengambil data kategori');
  }

  const result = await response.json();

  return result.data;
}

// Mencari produk berdasarkan nama
export async function searchProducts(keyword) {
  const response = await fetch(
    `${API_URL}/products?search=${encodeURIComponent(keyword)}`
  );

  if (!response.ok) {
    throw new Error('Gagal mencari produk');
  }

  const result = await response.json();

  return result.data;
}