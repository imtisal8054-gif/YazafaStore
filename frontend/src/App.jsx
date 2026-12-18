
import { useState, useEffect } from 'react';
import './App.css';
import { getProducts, getCategories } from './services/api';

// Ganti dengan nomor WhatsApp bisnis kamu
const WHATSAPP_NUMBER = '6287810655521';

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');

  // Memfilter produk berdasarkan nama
 const filteredProducts = products.filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === 'all' ||
    product.category?.id === Number(selectedCategory);
  const price = Number(product.price);

const matchesPrice =
  selectedPrice === 'all' ||
  (selectedPrice === 'under25' && price < 25000) ||
  (selectedPrice === '25to40' && price >= 25000 && price <= 40000) ||
  (selectedPrice === '40to50' && price > 40000 && price <= 50000) ||
  (selectedPrice === 'above50' && price > 50000);

  return matchesSearch && matchesCategory && matchesPrice;
});

  // Mengambil data dari API
  useEffect(() => {
    async function loadData() {
      try {
        const [productData, categoryData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);

        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);
  // Mengembalikan semua filter ke kondisi awal
function resetFilters() {
  setSearch('');
  setSelectedCategory('all');
  setSelectedPrice('all');
}
  // Membuat pesan WhatsApp otomatis
  function createWhatsAppLink(productName) {
    const message = `Halo YazafaStore, saya tertarik ingin memesan ${productName}. Apakah produk ini masih tersedia?`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  return (
    <div className="app">

      {/* Navbar */}
      <header className="navbar">
        <h2 className="logo">yazafaStore</h2>

        <nav>
          <a href="#">Beranda</a>
          <a href="#kategori">Kategori</a>
          <a href="#produk">Produk</a>
        </nav>

        <a
            href="https://wa.me/6287810655521?text=Halo%20YazafaStore%2C%20saya%20ingin%20bertanya%20mengenai%20produk%20yang%20tersedia."
            target="_blank"
            rel="noopener noreferrer"
            className="contact-button"
          >
            Hubungi Kami
        </a>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            KOLEKSI HIJAB PILIHAN
          </span>

          <h1>
            Tampil Anggun,
            <br />
            Nyaman Setiap Hari
          </h1>

          <p>
            Temukan koleksi hijab favoritmu dengan
            berbagai pilihan model dan harga.
          </p>

          <a href="#produk" className="hero-button">
            Lihat Koleksi
          </a>
        </div>
      </section>

      {/* Kategori */}
      <section className="section" id="kategori">
        <div className="section-heading">
          <span>KATEGORI</span>
          <h2>Temukan Pilihanmu</h2>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.id}>
              {category.name}
            </div>
          ))}
        </div>
      </section>

      {/* Produk */}
      <section className="section" id="produk">
        <div className="section-heading">
          <span>KOLEKSI KAMI</span>
          <h2>Produk Pilihan</h2>
        </div>

        {/* Pencarian Produk */}
        <div className="product-search">
  <input
    type="text"
    placeholder="Cari nama hijab..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
  >
    <option value="all">Semua Kategori</option>

    {categories.map((category) => (
      <option key={category.id} value={category.id}>
        {category.name}
      </option>
    ))}
  </select>
  <select
  value={selectedPrice}
  onChange={(e) => setSelectedPrice(e.target.value)}
>
  <option value="all">Semua Harga</option>
  <option value="under25">Di bawah Rp25.000</option>
  <option value="25to40">Rp25.000 - Rp40.000</option>
  <option value="40to50">Rp40.001 - Rp50.000</option>
  <option value="above50">Di atas Rp50.000</option>
</select>
<button
  type="button"
  className="reset-button"
  onClick={resetFilters}
>
  Reset Filter
</button>
</div>

        {/* Loading */}
        {loading && (
          <p className="empty-products">
            Memuat produk...
          </p>
        )}

        {/* Error */}
        {error && (
          <p className="empty-products">
            {error}
          </p>
        )}

        {/* Produk Kosong */}
        {!loading && !error && products.length === 0 && (
          <p className="empty-products">
            Belum ada produk tersedia.
          </p>
        )}

        {/* Produk Tidak Ditemukan */}
        {!loading && !error && products.length > 0 && filteredProducts.length === 0 && (
          <p className="empty-products">
            Produk yang kamu cari tidak ditemukan.
          </p>
        )}

        {/* Daftar Produk */}
        <div className="product-grid">
          {!loading && !error && filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>

              {/* Gambar Produk */}
              <div className="product-image">
                <img
                  src={`/images/${product.slug}.jpg`}
                  alt={product.name}
                />
              </div>

              {/* Informasi Produk */}
              <div className="product-info">
                <span className="product-category">
                  {product.category?.name}
                </span>

                <h3>{product.name}</h3>

                <p className="product-price">
                  Rp{Number(product.price).toLocaleString('id-ID')}
                </p>

                {/* Informasi Stok */}
                {product.stock > 0 ? (
                  <span className="stock-available">
                    Stok: {product.stock}
                  </span>
                ) : (
                  <span className="stock-empty">
                    Stok habis
                  </span>
                )}
              
                {/* Tombol WhatsApp */}
                {product.stock > 0 && (
                  <a
                    href={createWhatsAppLink(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="order-button"
                  >
                    Pesan via WhatsApp
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>yazafaStore</h2>
        <p>Temukan hijab favoritmu bersama kami.</p>
      </footer>

    </div>
  );
}

export default App;
