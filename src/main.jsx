import React, { useState } from "react";
import { createRoot } from "react-dom/client";

const SUPABASE_URL = "https://aewlcswxborqvtmvfmom.supabase.co";
const SUPABASE_KEY = "sb_publishable_Q_ig7rTNy6WbUV5PYTcfUQ_KNkmvq-P";

const products = [
  {
    id: "RA",
    name: "Ragout Ayam",
    pcs: "6 PCS",
    description:
      "Risoles dengan isian ayam, sayuran, dan full susu. Perpaduan rasa manis, gurih, dan creamy.",
    frozen: 29000,
    fried: 34000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/risolusi-3382.jpeg",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/risolusi-3414.jpeg"
    }
  },
  {
    id: "RM",
    name: "Ragout Ayam Mini",
    pcs: "10 PCS",
    description:
      "Komposisi rasa yang sama dengan ragout ayam, hanya ukuran lebih kecil. Lembut, gurih, dan creamy dalam setiap gigitan.",
    frozen: 37000,
    fried: 42000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/risolusi-3370.jpeg",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/risolusi-3424.jpeg"
    }
  },
  {
    id: "SB",
    name: "Smoked Beef Mayo",
    pcs: "6 PCS",
    description:
      "Risoles dengan isian telur rebus, smoked beef dan mayonnaise yang creamy dan gurih, menghadirkan cita rasa lezat di setiap gigitan.",
    frozen: 34000,
    fried: 39000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/risolusi-3360.jpeg",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/risolusi-3402.jpeg"
    }
  },
  {
    id: "AS",
    name: "Ayam Suwir Pedas",
    pcs: "5 PCS",
    description:
      "Risoles dengan Isian ayam suwir pedas dengan racikan bumbu pilihan. Perpaduan rasa gurih dan pedas yang menggugah selera.",
    frozen: 30000,
    fried: 35000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/IMG_8575.jpeg",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/IMG_8647.jpeg"
    }
  },
  {
    id: "DC",
    name: "Double Cheese Choco",
    pcs: "5 PCS",
    description:
      "Risoles varian manis dengan isian keju mozarella, cheddar, dan choco crunchy dalam satu gigitan. Sensasi rasa manis dan creamy untuk pencinta camilan manis.",
    frozen: 42000,
    fried: null,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/IMG_8582.jpeg"
    }
  },
  {
    id: "MX",
    name: "Mixed Ragout Mayo",
    pcs: "6 PCS",
    description:
      "Kombinasi dua varian favorit dalam satu box: 3 pcs Smoked Beef Mayo dan 3 pcs Ragout Ayam.",
    frozen: 32000,
    fried: 37000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/risolusi-3398.jpeg",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/risolusi-3460.jpeg"
    }
  },
  {
    id: "SS",
    name: "Sosis Solo",
    pcs: "10 PCS",
    description:
      "Sosis solo dengan isian ayam berbumbu yang gurih dan kaya rasa. Camilan klasik yang cocok untuk segala suasana.",
    frozen: 37000,
    fried: 45000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/IMG_8567.jpeg",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/IMG_8669.jpeg"
    }
  }
];

const rupiah = (number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);

export default function App() {
  const [cart, setCart] = useState([]);
  const [variant, setVariant] = useState({});
  const [showCart, setShowCart] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    delivery: "Grab",
    notes: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  function addToCart(product) {
    const selected = variant[product.id] || "frozen";
    const price = selected === "fried" ? product.fried : product.frozen;

    if (!price) return;

    const key = `${product.id}-${selected}`;

    setCart((old) => {
      const found = old.find((item) => item.key === key);

      if (found) {
        return old.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...old,
        {
          key,
          id: product.id,
          name: product.name,
          variant: selected === "fried" ? "Fried" : "Frozen",
          price,
          pcs: product.pcs,
          quantity: 1
        }
      ];
    });

    setMessage(`${product.name} ditambahkan ke keranjang`);
    setTimeout(() => setMessage(""), 2200);
  }

  function changeQuantity(key, amount) {
    setCart((old) =>
      old
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  async function checkout(event) {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Keranjang belanja masih kosong.");
      return;
    }

    setLoading(true);
    setMessage("");

    const order = {
      customer_name: customer.name.trim(),
      customer_phone: customer.phone.trim(),
      customer_address: customer.address.trim(),
      delivery_method: customer.delivery,
      notes: customer.notes.trim(),
      items: cart,
      total_amount: total
    };

    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify(order)
      });

      const responseText = await response.text();

      let result = {};

      if (responseText) {
        try {
          result = JSON.parse(responseText);
        } catch {
          result = { message: responseText };
        }
      }

      if (!response.ok) {
        throw new Error(
          result.message ||
          result.error_description ||
          responseText ||
          `Gagal menyimpan pesanan. Kode: ${response.status}`
        );
      }

      setCart([]);

      setCustomer({
        name: "",
        phone: "",
        address: "",
        delivery: "Grab",
        notes: ""
      });

      setShowCart(false);

      alert(
        `Terima kasih ya kak, Pesanan Risolusi berhasil disimpan.\n\nTotal: ${rupiah(total)}\n\nSilakan tunggu konfirmasi dari admin Risolusi 🧡.`
      );

    } catch (error) {
      alert(
        `Mohon maaf ya kak, Pesanan belum berhasil disimpan, kakak bisa refresh halaman ini.\n\nDetail: ${error.message}`
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, sans-serif; background: #fffaf3; color: #39291f; }
        button, input, textarea, select { font: inherit; }
        button { cursor: pointer; }
        .app { min-height: 100vh; }

        .topbar {
          background: #fff;
          padding: 12px 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 5;
          box-shadow: 0 2px 12px #0000000d;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #ed7624;
          font-size: 25px;
          font-weight: 900;
          letter-spacing: -1px;
        }

        .brand img {
          width: 48px;
          height: 48px;
          object-fit: contain;
          flex-shrink: 0;
        }

        .brand small {
          display: block;
          font-size: 8px;
          letter-spacing: 2px;
          color: #806b5c;
          text-align: left;
          margin-top: 3px;
        }

        .cart-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
        }

        .cart-button {
          border: 0;
          border-radius: 30px;
          padding: 11px 17px;
          background: #ed7624;
          color: white;
          font-weight: bold;
        }

        .halal-logo {
          width: 34px;
          height: 25px;
          object-fit: contain;
        }

        .hero { background: linear-gradient(120deg,#f47b26,#d95c19); color: white; padding: 52px 7%; }
        .hero h1 { font-size: clamp(30px,6vw,49px); margin: 0 0 12px; max-width: 650px; }
        .hero p { font-size: 16px; line-height: 1.7; max-width: 540px; margin: 0; color: #fff3e8; }
        .hero-tag { display: inline-block; border: 1px solid #ffffff88; padding: 7px 13px; border-radius: 20px; font-size: 11px; margin-bottom: 17px; letter-spacing: 1px; }
        .section { padding: 35px 5%; max-width: 1200px; margin: auto; }
        .section h2 { font-size: 25px; margin: 0 0 7px; }
        .muted { color: #89796e; font-size: 13px; line-height: 1.6; }
        .products { display: grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr)); gap: 20px; margin-top: 24px; }
        .product { background: white; border-radius: 17px; overflow: hidden; box-shadow: 0 4px 18px #603b1a10; border: 1px solid #f1e7dc; }
        .product img { width: 100%; height: 205px; object-fit: cover; display: block; background: #f3e7da; }
        .product-info { padding: 16px; }
        .product h3 { margin: 0 0 5px; font-size: 17px; }
        .pcs { font-size: 11px; color: #9b8879; letter-spacing: 1px; }
        .description { font-size: 12px; color: #89796e; min-height: 30px; line-height: 1.5; margin-top: 8px; }
        .variant { display: flex; gap: 7px; margin: 14px 0; }
        .variant button { flex: 1; border: 1px solid #e8d9c9; background: #fffaf5; color: #765b48; border-radius: 8px; padding: 9px 4px; font-size: 12px; }
        .variant button.active { background: #fff0e2; border-color: #ed7624; color: #d65d16; font-weight: bold; }
        .price { color: #df681e; font-weight: 800; font-size: 18px; margin: 12px 0; }
        .add { width: 100%; border: 0; border-radius: 9px; padding: 12px; background: #ed7624; color: white; font-weight: bold; }
        .add:disabled { opacity: .4; cursor: not-allowed; }
        .footer { background: #39291f; color: #f9e9da; text-align: center; padding: 30px 15px; font-size: 12px; line-height: 1.8; }
        .overlay { position: fixed; inset: 0; background: #0008; z-index: 10; display: flex; justify-content: flex-end; }
        .drawer { background: #fffaf3; width: min(100%,470px); height: 100%; overflow-y: auto; padding: 23px; }
        .drawer-head { display: flex; justify-content: space-between; align-items: center; }
        .close { border: 0; background: transparent; font-size: 25px; }
        .cart-item { display: flex; justify-content: space-between; gap: 10px; padding: 15px 0; border-bottom: 1px solid #eadfd3; }
        .qty { display: flex; align-items: center; gap: 10px; margin-top: 8px; }
        .qty button { border: 1px solid #e6d7c8; background: white; border-radius: 6px; width: 27px; height: 27px; }
        .field { margin: 13px 0; }
        .field label { display: block; font-size: 12px; font-weight: bold; margin-bottom: 6px; }
        .field input, .field textarea, .field select { width: 100%; border: 1px solid #e6d9cd; background: white; border-radius: 9px; padding: 12px; outline-color: #ed7624; }
        .field textarea { min-height: 75px; resize: vertical; }
        .total { display: flex; justify-content: space-between; font-weight: bold; font-size: 18px; padding: 18px 0; }
        .submit { width: 100%; border: 0; background: #ed7624; color: white; border-radius: 10px; padding: 15px; font-weight: bold; }
        .toast { position: fixed; z-index: 20; bottom: 20px; left: 50%; transform: translateX(-50%); background: #39291f; color: white; padding: 12px 18px; border-radius: 25px; font-size: 13px; box-shadow: 0 4px 15px #0003; }

        @media(max-width:600px) {
          .hero { padding: 40px 6%; }
          .section { padding: 30px 5%; }
          .products { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 11px; }
          .product img { height: 145px; }
          .product-info { padding: 11px; }
          .product h3 { font-size: 14px; }
          .price { font-size: 15px; }
          .variant button { font-size: 10px; }
          .add { font-size: 12px; padding: 10px 5px; }

          .brand {
            font-size: 21px;
            gap: 7px;
          }

          .brand img {
            width: 42px;
            height: 42px;
          }

          .cart-button {
            padding: 10px 12px;
            font-size: 11px;
          }

          .halal-logo {
            width: 31px;
            height: 23px;
          }
        }
      `}</style>

      <header className="topbar">
        <div className="brand">
          <img
            src="https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/IMG_9550.png"
            alt="Logo Risolusi"
          />

          <div>
            RISOLUSI
            <small>BITE • LOVE • REPEAT</small>
          </div>
        </div>

        <div className="cart-area">
          <button
            className="cart-button"
            onClick={() => setShowCart(true)}
          >
            🛒 Keranjang ({totalItems})
          </button>

          <img
            className="halal-logo"
            src="https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/IMG_1675.png"
            alt="Logo Halal Indonesia"
          />
        </div>
      </header>

      <section className="hero">
        <div className="hero-tag">HOMEMADE WITH LOVE</div>
        <h1>Teman Nyemil Sehat Untuk Setiap Momen</h1>
        <p>
          Nikmati risoles premium dari Risolusi. Dibuat dengan bahan berkualitas, Halal, praktis disajikan serta cocok untuk stok di rumah maupun acara spesial.
        </p>
      </section>

      <main className="section">
        <h2>Menu Risolusi</h2>
        <div className="muted">
          Pilih varian Frozen atau Fried, lalu tambahkan ke keranjang.
        </div>

        <div className="products">
          {products.map((product) => {
            const selected = variant[product.id] || "frozen";
            const price =
              selected === "fried" ? product.fried : product.frozen;
            const photo = product.images[selected];

            return (
              <article className="product" key={product.id}>
                <img
                  src={photo}
                  alt={product.name}
                  loading="lazy"
                />

                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="pcs">{product.pcs}</div>

                  <div className="description">
                    {product.description || "Risoles pilihan dari Risolusi."}
                  </div>

                  <div className="variant">
                    <button
                      className={selected === "frozen" ? "active" : ""}
                      onClick={() =>
                        setVariant({ ...variant, [product.id]: "frozen" })
                      }
                    >
                      Frozen
                    </button>

                    <button
                      className={selected === "fried" ? "active" : ""}
                      disabled={!product.fried}
                      onClick={() =>
                        setVariant({ ...variant, [product.id]: "fried" })
                      }
                    >
                      Fried
                    </button>
                  </div>

                  <div className="price">
                    {price ? rupiah(price) : "Tidak tersedia"}
                    <span style={{ fontSize: 11, color: "#988779" }}>
                      {" "}/ Box
                    </span>
                  </div>

                  <button
                    className="add"
                    disabled={!price}
                    onClick={() => addToCart(product)}
                  >
                    + Tambah ke Keranjang
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <footer className="footer">
        <strong>RISOLUSI OFFICIAL STORE</strong>
        <br />
        Terima kasih sudah memilih produk Risolusi.
        <br />
        © 2027 Risolusi. All rights reserved.
      </footer>

      {showCart && (
        <div className="overlay" onClick={() => setShowCart(false)}>
          <div className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h2>Keranjang Belanja</h2>
              <button className="close" onClick={() => setShowCart(false)}>
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="muted">Keranjang kamu masih kosong.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.key}>
                    <div>
                      <strong>{item.name}</strong>

                      <div className="muted">
                        {item.variant} • {item.pcs}
                      </div>

                      <div
                        style={{
                          color: "#df681e",
                          fontWeight: "bold",
                          marginTop: 5
                        }}
                      >
                        {rupiah(item.price)}
                      </div>

                      <div className="qty">
                        <button onClick={() => changeQuantity(item.key, -1)}>
                          −
                        </button>

                        {item.quantity}

                        <button onClick={() => changeQuantity(item.key, 1)}>
                          +
                        </button>
                      </div>
                    </div>

                    <strong>
                      {rupiah(item.price * item.quantity)}
                    </strong>
                  </div>
                ))}

                <div className="total">
                  <span>Total Belanja</span>
                  <span>{rupiah(total)}</span>
                </div>

                <h3>Data Pemesan</h3>

                <form onSubmit={checkout}>
                  <div className="field">
                    <label>Nama lengkap</label>
                    <input
                      required
                      value={customer.name}
                      onChange={(e) =>
                        setCustomer({ ...customer, name: e.target.value })
                      }
                      placeholder="Nama penerima"
                    />
                  </div>

                  <div className="field">
                    <label>Nomor WhatsApp</label>
                    <input
                      required
                      type="tel"
                      value={customer.phone}
                      onChange={(e) =>
                        setCustomer({ ...customer, phone: e.target.value })
                      }
                      placeholder="08xxxxxxxxxx"
                    />
                  </div>

                  <div className="field">
                    <label>Alamat lengkap</label>
                    <textarea
                      required
                      value={customer.address}
                      onChange={(e) =>
                        setCustomer({ ...customer, address: e.target.value })
                      }
                      placeholder="Alamat pengiriman lengkap"
                    />
                  </div>

                  <div className="field">
                    <label>Metode Pengiriman</label>
                    <select
                      value={customer.delivery}
                      onChange={(e) =>
                        setCustomer({
                          ...customer,
                          delivery: e.target.value
                        })
                      }
                    >
                      <option value="Grab">Grab</option>
                      <option value="Gojek">Gojek</option>
                      <option value="Paxel">Paxel</option>
                      <option value="Anteraja">Anteraja</option>
                      <option value="Lalamove">Lalamove</option>
                      <option value="Ambil sendiri">Ambil sendiri</option>
                    </select>
                  </div>

                  <div className="field">
                    <label>Catatan pesanan (opsional)</label>
                    <textarea
                      value={customer.notes}
                      onChange={(e) =>
                        setCustomer({ ...customer, notes: e.target.value })
                      }
                      placeholder="Catatan tambahan..."
                    />
                  </div>

                  <div className="total">
                    <span>Total Pembayaran</span>
                    <span>{rupiah(total)}</span>
                  </div>

                  <button
                    className="submit"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Mengirim Pesanan..." : "Kirim Pesanan"}
                  </button>

                  <p className="muted">
                    Pesanan akan dikirim ke sistem Risolusi untuk diproses.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {message && <div className="toast">{message}</div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
