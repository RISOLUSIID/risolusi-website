
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

const SUPABASE_URL = "https://aewlcswxborqvtmvfmom.supabase.co";
const SUPABASE_KEY = "sb_publishable_Q_ig7rTNy6WbUV5PYTcfUQ_KNkmvq-P";

const BANK_NAME = "BCA";
const BANK_ACCOUNT = "5721167608";
const BANK_HOLDER = "Fia Monica Rahmadhani";

const LOGO_RISOLUSI = "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/IMG_9550.png";
const LOGO_HALAL = "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/IMG_1675.png";
const LOGO_CINTA_INDONESIA = "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/IMG_1676.png";

// Fried hanya tersedia untuk Grab, Gojek, dan Ambil Sendiri.
const FRIED_DELIVERY_METHODS = ["Grab", "Gojek", "Ambil sendiri"];

const products = [
  {
    id: "RA", name: "Ragout Ayam", pcs: "6 PCS",
    description: "Risoles dengan isian ayam, sayuran, dan full susu. Perpaduan rasa manis, gurih, dan creamy.",
    frozen: 29000, fried: 34000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Ragout%20Ayam%20isi%206%20Frozenn.webp",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Ragout%20Ayam%20isi%206%20Fried.webp"
    }
  },
  {
    id: "RM", name: "Ragout Ayam Mini", pcs: "10 PCS",
    description: "Komposisi rasa yang sama dengan ragout ayam, hanya ukuran lebih kecil. Lembut, gurih, dan creamy dalam setiap gigitan.",
    frozen: 37000, fried: 42000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Ragout%20Mini%20Frozenn.webp",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Ragout%20mini%20fried.webp"
    }
  },
  {
    id: "SB", name: "Smoked Beef Mayo", pcs: "6 PCS",
    description: "Risoles dengan isian telur rebus, smoked beef dan mayonnaise yang creamy dan gurih, menghadirkan cita rasa lezat di setiap gigitan.",
    frozen: 34000, fried: 39000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Smoked%20Beef%20Mayo%20Frozen.webp",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Smoked%20beef%20mayo%20fried.webp"
    }
  },
  {
    id: "AS", name: "Ayam Suwir Pedas", pcs: "5 PCS",
    description: "Risoles dengan Isian ayam suwir pedas dengan racikan bumbu pilihan. Perpaduan rasa gurih dan pedas yang menggugah selera.",
    frozen: 30000, fried: 35000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Ayam%20Suwir%20Pedas%20Frozen.webp",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Ayam%20Suwir%20Pedas%20Fried.webp"
    }
  },
  {
    id: "DC", name: "Double Cheese Choco", pcs: "5 PCS",
    description: "Risoles varian manis dengan isian keju mozarella, cheddar, dan choco crunchy dalam satu gigitan. Sensasi rasa manis dan creamy untuk pencinta camilan manis.",
    frozen: 42000, fried: null,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/%20Double%20Choco%20Cheese%20Frozen.webp"
    }
  },
  {
    id: "MX", name: "Mixed Ragout Mayo", pcs: "6 PCS",
    description: "Kombinasi dua varian favorit dalam satu box: 3 pcs Smoked Beef Mayo dan 3 pcs Ragout Ayam.",
    frozen: 32000, fried: 37000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Mix%20Ragout%20Mayo%20Frozen.webp",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Mix%20Ragout%20Mayo%20Fried.webp"
    }
  },
  {
    id: "SS", name: "Sosis Solo", pcs: "10 PCS",
    description: "Sosis solo dengan isian ayam berbumbu yang gurih dan kaya rasa. Camilan klasik yang cocok untuk segala suasana.",
    frozen: 37000, fried: 45000,
    images: {
      frozen: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Sosis%20Solo%20Frozen.webp",
      fried: "https://aewlcswxborqvtmvfmom.supabase.co/storage/v1/object/public/public-images/Sosis%20solo%20fried.webp"
    }
  }
];

const rupiah = (number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(Number(number || 0));

const ORDER_STATUSES = [
  "Menunggu Konfirmasi Ongkir",
  "Menunggu Pembayaran",
  "Menunggu Verifikasi",
  "Sudah Dibayar",
  "Diproses",
  "Siap Dikirim",
  "Selesai",
  "Dibatalkan"
];

function normalizeWhatsApp(phone) {
  let number = String(phone || "").replace(/\D/g, "");
  if (number.startsWith("0")) number = "62" + number.slice(1);
  else if (number && !number.startsWith("62")) number = "62" + number;
  return number;
}

/* =========================
   DASHBOARD ADMIN
========================= */

function AdminPage() {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("risolusi_admin_session") || "null");
    } catch {
      return null;
    }
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("Semua");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shippingDrafts, setShippingDrafts] = useState({});

  const authHeaders = {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${session?.access_token || SUPABASE_KEY}`
  };

  async function login(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${SUPABASE_URL}/auth/v1/token?grant_type=password`,
        {
          method: "POST",
          headers: {
            apikey: SUPABASE_KEY,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email.trim(),
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.msg || data.message || "Login gagal. Periksa email dan password."
        );
      }

      localStorage.setItem(
        "risolusi_admin_session",
        JSON.stringify(data)
      );

      setSession(data);
      setPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadOrders() {
    if (!session?.access_token) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/orders?select=*&order=created_at.desc`,
        {
          headers: authHeaders
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.hint || "Gagal mengambil pesanan."
        );
      }

      setOrders(data);

      setShippingDrafts((old) => {
        const next = { ...old };

        data.forEach((order) => {
          if (next[order.id] === undefined) {
            next[order.id] =
              order.delivery_method === "Ambil sendiri"
                ? "0"
                : order.shipping_amount == null
                  ? ""
                  : String(order.shipping_amount);
          }
        });

        return next;
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!session?.access_token) return;

    loadOrders();

    const timer = setInterval(loadOrders, 30000);
    return () => clearInterval(timer);
  }, [session?.access_token]);

  async function updateStatus(order, status) {
    setError("");

    const paymentStatus =
      status === "Menunggu Verifikasi"
        ? "Menunggu Verifikasi"
        : ["Sudah Dibayar", "Diproses", "Siap Dikirim", "Selesai"].includes(status)
          ? "Sudah Dibayar"
          : status === "Dibatalkan"
            ? "Dibatalkan"
            : "Belum Dibayar";

    try {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/orders?id=eq.${encodeURIComponent(order.id)}`,
        {
          method: "PATCH",
          headers: {
            ...authHeaders,
            "Content-Type": "application/json",
            Prefer: "return=minimal"
          },
          body: JSON.stringify({
            status,
            payment_status: paymentStatus
          })
        }
      );

      const result = await response.text();

      if (!response.ok) {
        throw new Error(result || "Gagal mengubah status.");
      }

      setOrders((old) =>
        old.map((item) =>
          item.id === order.id
            ? { ...item, status, payment_status: paymentStatus }
            : item
        )
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function saveShipping(order) {
    setError("");

    const isPickup = order.delivery_method === "Ambil sendiri";
    const raw = isPickup ? "0" : shippingDrafts[order.id];

    if (
      raw === "" ||
      raw === undefined ||
      raw === null ||
      !Number.isFinite(Number(raw)) ||
      Number(raw) < 0
    ) {
      setError(
        "Masukkan nominal ongkir yang valid untuk pesanan " +
        (order.order_number || order.id) + "."
      );
      return;
    }

    const shipping = Math.round(Number(raw));

    try {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/orders?id=eq.${encodeURIComponent(order.id)}`,
        {
          method: "PATCH",
          headers: {
            ...authHeaders,
            "Content-Type": "application/json",
            Prefer: "return=minimal"
          },
          body: JSON.stringify({
            shipping_amount: shipping
          })
        }
      );

      const result = await response.text();

      if (!response.ok) {
        throw new Error(result || "Gagal menyimpan ongkir.");
      }

      setOrders((old) =>
        old.map((item) =>
          item.id === order.id
            ? { ...item, shipping_amount: shipping }
            : item
        )
      );

      setShippingDrafts((old) => ({
        ...old,
        [order.id]: String(shipping)
      }));

      alert("Ongkir berhasil disimpan.");
    } catch (err) {
      setError(err.message);
    }
  }

  function logout() {
    localStorage.removeItem("risolusi_admin_session");
    setSession(null);
    setOrders([]);
    setShippingDrafts({});
  }

  function paymentWhatsAppLink(order) {
    const phone = normalizeWhatsApp(order.customer_phone);
    const subtotal = Number(order.total_amount || 0);
    const shipping = Number(order.shipping_amount || 0);
    const grandTotal = subtotal + shipping;

    const itemLines = Array.isArray(order.items)
      ? order.items.map((item) =>
          `- ${item.name} (${item.variant}) ${item.quantity} box x ${rupiah(item.price)} = ${rupiah(Number(item.quantity) * Number(item.price))}`
        ).join("\n")
      : "- Detail produk tidak tersedia";

    const message = [
      `Halo Kak ${order.customer_name || ""} 🧡`,
      "",
      "Terima kasih sudah memesan Risolusi.",
      "Berikut rincian pesanan Kakak:",
      "",
      "Detail pesanan:",
      itemLines,
      "",
      `Subtotal produk: ${rupiah(subtotal)}`,
      `Metode pengiriman: ${order.delivery_method || "-"}`,
      `Ongkir: ${rupiah(shipping)}`,
      `TOTAL PEMBAYARAN: ${rupiah(grandTotal)}`,
      "",
      "Pembayaran dapat dilakukan melalui transfer ke rekening:",
      `Bank: ${BANK_NAME}`,
      `No. Rekening: ${BANK_ACCOUNT}`,
      `Atas Nama: ${BANK_HOLDER}`,
      "",
      "Setelah transfer, mohon kirimkan bukti pembayaran melalui chat ini ya kak, agar pesanan dapat segera kami proses.",
      "",
      "Terima kasih telah memilih Risolusi. Bite • Love • Repeat 🧡"
    ].join("\n");

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  const visibleOrders =
    filter === "Semua"
      ? orders
      : orders.filter(
          (order) =>
            (order.status || "Menunggu Konfirmasi Ongkir") === filter
        );

  const orderValue = orders
    .filter((order) => order.status !== "Dibatalkan")
    .reduce(
      (sum, order) =>
        sum +
        Number(order.total_amount || 0) +
        Number(order.shipping_amount || 0),
      0
    );

  const newOrders = orders.filter(
    (order) =>
      !order.status ||
      ["Baru", "Menunggu Konfirmasi Ongkir"].includes(order.status)
  ).length;

  return (
    <div className="admin-page">
      <style>{`
        .admin-page{min-height:100vh;background:#fffaf3;color:#39291f;font-family:Arial,sans-serif;padding-bottom:35px}
        .admin-header{background:white;padding:16px 5%;display:flex;justify-content:space-between;align-items:center;box-shadow:0 2px 12px #0000000d}
        .admin-header strong{color:#ed7624;font-size:21px}
        .admin-content{max-width:1000px;margin:auto;padding:25px 4%}
        .admin-login{background:white;padding:25px;border-radius:15px;max-width:390px;margin:55px auto;border:1px solid #eee}
        .admin-login input,.admin-filter,.admin-status,.shipping-input{display:block;width:100%;padding:12px;margin:8px 0 16px;border:1px solid #e6d9cd;border-radius:8px;background:white}
        .admin-button{background:#ed7624;color:white;border:0;padding:12px 17px;border-radius:8px;font-weight:bold;cursor:pointer}
        .admin-button:disabled{opacity:.6;cursor:not-allowed}
        .admin-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:20px 0}
        .admin-stat{background:white;border:1px solid #eee;border-radius:10px;padding:13px;overflow-wrap:anywhere}
        .admin-order{background:white;border:1px solid #eee;border-radius:13px;padding:17px;margin-bottom:15px;overflow-wrap:anywhere}
        .admin-order h3{color:#ed7624;margin-bottom:7px}
        .admin-items{background:#fffaf3;padding:12px;border-radius:8px;line-height:1.8}
        .admin-wa{display:inline-block;background:#168b51;color:white;text-decoration:none;padding:12px 15px;border-radius:8px;margin-top:12px;font-size:13px;font-weight:bold}
        .shipping-box{background:#fff8ee;border:1px solid #f0dfcc;padding:13px;border-radius:10px;margin-top:14px}
        .shipping-row{display:flex;gap:9px;align-items:center;flex-wrap:wrap}
        .shipping-row .shipping-input{flex:1;min-width:150px;margin:8px 0}
        .admin-note{font-size:12px;color:#89796e;line-height:1.5}
        @media(max-width:600px){.admin-stats{grid-template-columns:1fr}}
      `}</style>

      <header className="admin-header">
        <strong>RISOLUSI ADMIN</strong>
        {session && (
          <button className="admin-button" onClick={logout}>
            Keluar
          </button>
        )}
      </header>

      {!session?.access_token ? (
        <form className="admin-login" onSubmit={login}>
          <h2 style={{ color: "#ed7624" }}>Login Admin</h2>
          <p>Masuk untuk mengelola pesanan Risolusi.</p>

          <label>Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email admin"
          />

          <label>Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button
            className="admin-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Memeriksa..." : "LOGIN ADMIN"}
          </button>
        </form>
      ) : (
        <main className="admin-content">
          <h2>Dashboard Pesanan</h2>
          <p style={{ color: "#89796e", fontSize: 13 }}>
            {session.user?.email}
            <br />
            Pembaruan pesanan otomatis setiap 30 detik.
          </p>

          <div className="admin-stats">
            <div className="admin-stat">
              <small>Total Pesanan</small>
              <h2>{orders.length}</h2>
            </div>

            <div className="admin-stat">
              <small>Pesanan Baru</small>
              <h2>{newOrders}</h2>
            </div>

            <div className="admin-stat">
              <small>Total Tagihan Pesanan</small>
              <h2 style={{ fontSize: 16 }}>{rupiah(orderValue)}</h2>
            </div>
          </div>

          {error && (
            <p style={{ color: "red", overflowWrap: "anywhere" }}>
              {error}
            </p>
          )}

          <div style={{
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
            margin: "20px 0"
          }}>
            <select
              className="admin-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              style={{ width: "auto", minWidth: 190 }}
            >
              <option value="Semua">Semua Pesanan</option>
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>

            <button
              className="admin-button"
              onClick={loadOrders}
              disabled={loading}
            >
              {loading ? "Memuat..." : "Refresh"}
            </button>
          </div>

          {loading && orders.length === 0 ? (
            <p>Memuat pesanan...</p>
          ) : visibleOrders.length === 0 ? (
            <p>Belum ada pesanan.</p>
          ) : (
            visibleOrders.map((order) => {
              const isPickup = order.delivery_method === "Ambil sendiri";
              const shippingSaved =
                order.shipping_amount !== null &&
                order.shipping_amount !== undefined &&
                order.shipping_amount !== "";

              const shipping = isPickup
                ? 0
                : Number(order.shipping_amount || 0);

              const grandTotal =
                Number(order.total_amount || 0) + shipping;

              const canSendPayment = isPickup || shippingSaved;

              return (
                <article className="admin-order" key={order.id}>
                  <h3>
                    Pesanan #{order.order_number || String(order.id).slice(0, 8)}
                  </h3>

                  <small style={{ color: "#89796e" }}>
                    {new Date(order.created_at).toLocaleString("id-ID")}
                  </small>

                  <p>
                    <strong>Nama:</strong> {order.customer_name}<br />
                    <strong>WhatsApp:</strong> {order.customer_phone}<br />
                    <strong>Alamat:</strong> {order.customer_address}<br />
                    <strong>Pengiriman:</strong> {order.delivery_method}<br />
                    <strong>Catatan:</strong> {order.notes || "-"}
                  </p>

                  <div className="admin-items">
                    <strong>Detail Pesanan</strong>
                    {Array.isArray(order.items) && order.items.map((item, index) => (
                      <div key={item.key || index}>
                        {item.name} - {item.variant}<br />
                        {item.quantity} box × {rupiah(item.price)}
                      </div>
                    ))}
                  </div>

                  <div className="shipping-box">
                    <strong>Pengaturan Ongkir</strong>

                    {isPickup ? (
                      <p className="admin-note">
                        Ambil Sendiri — ongkir otomatis Rp0.
                      </p>
                    ) : (
                      <>
                        <label htmlFor={`shipping-${order.id}`}>
                          Masukkan ongkir ({order.delivery_method})
                        </label>

                        <div className="shipping-row">
                          <input
                            id={`shipping-${order.id}`}
                            className="shipping-input"
                            type="number"
                            min="0"
                            step="1000"
                            placeholder="Contoh: 15000"
                            value={shippingDrafts[order.id] ?? ""}
                            onChange={(e) =>
                              setShippingDrafts((old) => ({
                                ...old,
                                [order.id]: e.target.value
                              }))
                            }
                          />

                          <button
                            className="admin-button"
                            onClick={() => saveShipping(order)}
                          >
                            Simpan Ongkir
                          </button>
                        </div>
                      </>
                    )}

                    {isPickup && !shippingSaved && (
                      <button
                        className="admin-button"
                        onClick={() => saveShipping(order)}
                      >
                        Simpan Ongkir Rp0
                      </button>
                    )}

                    <p className="admin-note">
                      Subtotal produk: {rupiah(order.total_amount)}<br />
                      Ongkir: {shippingSaved || isPickup ? rupiah(shipping) : "Belum ditentukan"}<br />
                      <strong>
                        Total tagihan: {canSendPayment ? rupiah(grandTotal) : "Menunggu ongkir"}
                      </strong>
                    </p>

                    {!isPickup && shippingSaved && (
                      <button
                        className="admin-button"
                        onClick={() => updateStatus(order, "Menunggu Pembayaran")}
                      >
                        Tandai Menunggu Pembayaran
                      </button>
                    )}
                  </div>

                  <h3 style={{ color: "#df681e" }}>
                    Total Tagihan: {canSendPayment ? rupiah(grandTotal) : "Menunggu konfirmasi ongkir"}
                  </h3>

                  <p className="admin-note">
                    Status pembayaran: {order.payment_status || "Belum Dibayar"}
                  </p>

                  <label>Status Pesanan</label>
                  <select
                    className="admin-status"
                    value={order.status || "Menunggu Konfirmasi Ongkir"}
                    onChange={(e) => updateStatus(order, e.target.value)}
                  >
                    {ORDER_STATUSES.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>

                  {canSendPayment ? (
                    <a
                      className="admin-wa"
                      href={paymentWhatsAppLink(order)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Hubungi Pembeli via WhatsApp
                    </a>
                  ) : (
                    <p className="admin-note">
                      Simpan ongkir terlebih dahulu untuk membuat pesan pembayaran WhatsApp.
                    </p>
                  )}
                </article>
              );
            })
          )}
        </main>
      )}
    </div>
  );
}

/* =========================
   TOKO RISOLUSI
========================= */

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

  const hasFriedItems = cart.some(
    (item) => item.variant === "Fried"
  );

  const friedDeliveryAllowed = FRIED_DELIVERY_METHODS.includes(
    customer.delivery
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

    // Cegah checkout Fried menggunakan metode di luar Grab,
    // Gojek, dan Ambil Sendiri.
    if (hasFriedItems && !friedDeliveryAllowed) {
      alert(
        "Mohon maaf ya kak, produk Fried hanya tersedia untuk Grab, Gojek, dan Ambil Sendiri.\n\nSilakan pilih salah satu metode tersebut atau ubah produk Fried menjadi Frozen."
      );
      return;
    }

    setLoading(true);
    setMessage("");

    const isPickup = customer.delivery === "Ambil sendiri";

    const order = {
      customer_name: customer.name.trim(),
      customer_phone: customer.phone.trim(),
      customer_address: customer.address.trim(),
      delivery_method: customer.delivery,
      notes: customer.notes.trim(),
      items: cart,
      total_amount: total,
      shipping_amount: isPickup ? 0 : null,
      status: isPickup
        ? "Menunggu Pembayaran"
        : "Menunggu Konfirmasi Ongkir",
      payment_status: "Belum Dibayar"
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
        `Terima kasih ya kak, pesanan Risolusi berhasil disimpan.\n\nSubtotal produk: ${rupiah(total)}\n${isPickup ? "Ongkir: Rp0 (Ambil sendiri)" : "Ongkir: menunggu konfirmasi admin"}\n\nSilakan tunggu konfirmasi dari admin Risolusi 🧡.`
      );
    } catch (error) {
      alert(
        `Mohon maaf ya kak, pesanan belum berhasil disimpan. Kakak bisa refresh halaman ini.\n\nDetail: ${error.message}`
      );
    } finally {
      setLoading(false);
    }
  }

  if (window.location.pathname.startsWith("/admin")) {
    return <AdminPage />;
  }

  return (
    <div className="app">
      <style>{`
        *{box-sizing:border-box}
        body{margin:0;font-family:Arial,sans-serif;background:#fffaf3;color:#39291f}
        button,input,textarea,select{font:inherit}
        button{cursor:pointer}
        .app{min-height:100vh}
        .topbar{background:#fff;padding:12px 5%;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:5;box-shadow:0 2px 12px #0000000d}
        .brand{display:flex;align-items:center;gap:11px;color:#ed7624;font-size:25px;font-weight:900;letter-spacing:-1px}
        .brand img{width:60px;height:60px;object-fit:contain;flex-shrink:0}
        .brand small{display:block;font-size:8px;letter-spacing:2px;color:#806b5c;text-align:left;margin-top:3px}
        .cart-area{display:flex;flex-direction:column;align-items:center;gap:8px}
        .cart-button{border:0;border-radius:30px;padding:11px 17px;background:#ed7624;color:white;font-weight:bold}
        .certification-logos{display:flex;align-items:center;justify-content:center;gap:9px}
        .certification-logos img{width:43px;height:34px;object-fit:contain;display:block}
        .hero{background:linear-gradient(120deg,#f47b26,#d95c19);color:white;padding:52px 7%}
        .hero h1{font-size:clamp(30px,6vw,49px);margin:0 0 12px;max-width:650px}
        .hero p{font-size:16px;line-height:1.7;max-width:540px;margin:0;color:#fff3e8}
        .hero-tag{display:inline-block;border:1px solid #ffffff88;padding:7px 13px;border-radius:20px;font-size:11px;margin-bottom:17px;letter-spacing:1px}
        .section{padding:35px 5%;max-width:1200px;margin:auto}
        .section h2{font-size:25px;margin:0 0 7px}
        .muted{color:#89796e;font-size:13px;line-height:1.6}
        .products{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;margin-top:24px}
        .product{background:white;border-radius:17px;overflow:hidden;box-shadow:0 4px 18px #603b1a10;border:1px solid #f1e7dc}
        .product img{width:100%;height:205px;object-fit:cover;display:block;background:#f3e7da}
        .product-info{padding:16px}
        .product h3{margin:0 0 5px;font-size:17px}
        .pcs{font-size:11px;color:#9b8879;letter-spacing:1px}
        .description{font-size:12px;color:#89796e;min-height:30px;line-height:1.5;margin-top:8px}
        .variant{display:flex;gap:7px;margin:14px 0}
        .variant button{flex:1;border:1px solid #e8d9c9;background:#fffaf5;color:#765b48;border-radius:8px;padding:9px 4px;font-size:12px}
        .variant button.active{background:#fff0e2;border-color:#ed7624;color:#d65d16;font-weight:bold}
        .variant button:disabled{opacity:.4;cursor:not-allowed}
        .price{color:#df681e;font-weight:800;font-size:18px;margin:12px 0}
        .add{width:100%;border:0;border-radius:9px;padding:12px;background:#ed7624;color:white;font-weight:bold}
        .add:disabled{opacity:.4;cursor:not-allowed}
        .footer{background:#39291f;color:#f9e9da;text-align:center;padding:30px 15px;font-size:12px;line-height:1.8}
        .overlay{position:fixed;inset:0;background:#0008;z-index:10;display:flex;justify-content:flex-end}
        .drawer{background:#fffaf3;width:min(100%,470px);height:100%;overflow-y:auto;padding:23px}
        .drawer-head{display:flex;justify-content:space-between;align-items:center}
        .close{border:0;background:transparent;font-size:25px}
        .cart-item{display:flex;justify-content:space-between;gap:10px;padding:15px 0;border-bottom:1px solid #eadfd3}
        .qty{display:flex;align-items:center;gap:10px;margin-top:8px}
        .qty button{border:1px solid #e6d7c8;background:white;border-radius:6px;width:27px;height:27px}
        .field{margin:13px 0}
        .field label{display:block;font-size:12px;font-weight:bold;margin-bottom:6px}
        .field input,.field textarea,.field select{width:100%;border:1px solid #e6d9cd;background:white;border-radius:9px;padding:12px;outline-color:#ed7624}
        .field textarea{min-height:75px;resize:vertical}
        .total{display:flex;justify-content:space-between;font-weight:bold;font-size:18px;padding:18px 0}
        .submit{width:100%;border:0;background:#ed7624;color:white;border-radius:10px;padding:15px;font-weight:bold}
        .submit:disabled{opacity:.6;cursor:not-allowed}
        .toast{position:fixed;z-index:20;bottom:20px;left:50%;transform:translateX(-50%);background:#39291f;color:white;padding:12px 18px;border-radius:25px;font-size:13px;box-shadow:0 4px 15px #0003}
        .fried-note{background:#fff1e5;border:1px solid #f3c9a8;color:#8c451d;padding:11px 12px;border-radius:9px;font-size:12px;line-height:1.6;margin:12px 0}
        .fried-warning{background:#fff0ed;border:1px solid #e9b4a9;color:#a33c2c;padding:11px 12px;border-radius:9px;font-size:12px;line-height:1.6;margin:12px 0}
        @media(max-width:600px){
          .hero{padding:40px 6%}
          .section{padding:30px 5%}
          .products{grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}
          .product img{height:145px}
          .product-info{padding:11px}
          .product h3{font-size:14px}
          .price{font-size:15px}
          .variant button{font-size:10px}
          .add{font-size:12px;padding:10px 5px}
          .brand{font-size:21px;gap:7px}
          .brand img{width:52px;height:52px}
          .cart-button{padding:10px 12px;font-size:11px}
          .certification-logos{gap:7px}
          .certification-logos img{width:38px;height:31px}
        }
      `}</style>

      <header className="topbar">
        <div className="brand">
          <img src={LOGO_RISOLUSI} alt="Logo Risolusi" />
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

          <div className="certification-logos">
            <img src={LOGO_HALAL} alt="Logo Halal Indonesia" />
            <img src={LOGO_CINTA_INDONESIA} alt="Aku Cinta Produk Indonesia" />
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-tag">HOMEMADE WITH LOVE</div>
        <h1>Teman Nyemil Sehat Untuk Setiap Momen</h1>
        <p>
          Yuk, nikmati kelezatan risoles premium dari Risolusi! Dibuat dari bahan-bahan berkualitas, halal, dan praktis disajikan kapan saja. Cocok untuk camilan di rumah, teman santai, hingga melengkapi momen spesial bersama orang tersayang 🧡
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

            return (
              <article className="product" key={product.id}>
                <img
                  src={product.images[selected]}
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
          <div
            className="drawer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-head">
              <h2>Keranjang Belanja</h2>
              <button
                className="close"
                onClick={() => setShowCart(false)}
              >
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

                  <div className="fried-note">
                    <strong>Informasi varian Fried:</strong><br />
                    Produk Fried hanya tersedia untuk pengiriman Grab, Gojek,
                    dan Ambil Sendiri. Untuk Paxel, Anteraja, dan Lalamove,
                    silakan pilih varian Frozen.
                  </div>

                  {hasFriedItems && !friedDeliveryAllowed && (
                    <div className="fried-warning">
                      <strong>Metode pengiriman belum sesuai.</strong><br />
                      Keranjang kamu masih berisi produk Fried. Silakan pilih
                      Grab, Gojek, atau Ambil Sendiri, atau ubah produk Fried
                      menjadi Frozen sebelum melanjutkan checkout.
                    </div>
                  )}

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
                    <span>Subtotal Produk</span>
                    <span>{rupiah(total)}</span>
                  </div>

                  <p className="muted">
                    {customer.delivery === "Ambil sendiri"
                      ? "Ongkir Rp0 untuk Ambil Sendiri."
                      : "Ongkir akan dikonfirmasi admin setelah pesanan diterima."}
                  </p>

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
