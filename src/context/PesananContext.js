import { createContext, useEffect, useState } from "react";

export const PesananContext = createContext();

export function PesananProvider({ children }) {
  // Mulai dengan empty array, lalu coba ambil data dari API
  const [orders, setOrders] = useState([]);

  // Ambil data pesanan dari API jika token tersedia
  // Gunakan dynamic import dari repository agar tidak cyclic
  // dan jalankan sekali saat provider mount
  useEffect(() => {
    let mounted = true;
    const fetch = async () => {
      try {
        const ProductRepository = (await import('../repositories/productRepository')).default;
        const data = await ProductRepository.getOrders();
        if (mounted && Array.isArray(data)) {
          // Normalisasi angka dan totals
          const normalized = data.map((order) => {
            const subtotal = (order.items || order.transaksi_items || []).reduce((s, it) => {
              const price = Number(it.harga_saat_ini || (it._produk && it._produk.harga) || it.harga || 0);
              const qty = Number(it.qty || it.quantity || 1);
              return s + price * qty;
            }, 0);
            const ongkir = order.ongkir ?? 5000;
            const voucherValue = order.voucherValue ?? 0;
            const coin = order.coin ?? 0;
            const totalBelanja = subtotal + ongkir - voucherValue - coin;
            return { ...order, subtotal, ongkir, voucherValue, coin, totalBelanja };
          });
          setOrders(normalized);
        }
      } catch (e) {
        console.warn('Gagal ambil pesanan di PesananProvider:', e);
      }
    };

    fetch();

    return () => { mounted = false; };
  }, []);

  const [lastAdded, setLastAdded] = useState(null);

  const tambahPesanan = (pesananBaru) => {
    setOrders((prev) => [pesananBaru, ...prev]);
    setLastAdded(pesananBaru);
  };

  const clearLastAdded = () => setLastAdded(null);

  // ⛔️ ubah jadi dibatalkan (bukan dihapus)
  const removeOrder = (id) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: "Dibatalkan" } : order
      )
    );
  };

  return (
    <PesananContext.Provider
      value={{
        orders,
        tambahPesanan,
        lastAdded,
        clearLastAdded,
        removeOrder,
      }}
    >
      {children}
    </PesananContext.Provider>
  );
}
