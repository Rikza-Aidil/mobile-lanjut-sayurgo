import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useContext, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

import { AuthContext } from '../context/AuthContext';
import { useAddToCart } from '../hooks/useAddToCart';
import { useOrders } from '../hooks/useOrders';
import styles from '../styles/detailpesananStyles';

export default function DetailPesanan() {
  const { orderId } = useLocalSearchParams();
  const [showProducts, setShowProducts] = useState(false); 
  
  const { orders, loading } = useOrders(); 
  const { addToCart } = useAddToCart();
  
  // Ambil Data User Login
  const { user } = useContext(AuthContext); 

  const order = useMemo(() => {
    if (!orders || orders.length === 0) return null;
    return orders.find(o => String(o.id) === String(orderId));
  }, [orders, orderId]);

  const { listItems, subtotal } = useMemo(() => {
    if (!order) return { listItems: [], subtotal: 0 };

    const items = order.transaksi_items_of_transaksi || 
                  order._transaksi_items_of_transaksii || 
                  order._transaksi_items || 
                  order.transaksi_items || 
                  order.items || 
                  [];

    const total = items.reduce((sum, item) => {
        const p = item._produk || item.produk_data || item;
        const price = Number(item.harga_saat_ini || p.harga || item.harga || 0);
        const qty = Number(item.qty || item.quantity || 1);
        return sum + (price * qty);
    }, 0);

    return { listItems: items, subtotal: total };
  }, [order]);

  const voucherValue = 0; 
  const ongkir = Number(order?.ongkir || 5000);

  // 👇 LOGIKA NAMA: Prioritaskan User Login
  // Pastikan Anda sudah LOGOUT dan LOGIN ULANG agar 'user.nama' terisi
  const namaUser = (user && user.nama) ? user.nama : (order?.user_name || "User");

  // Status helper: apakah pesanan sedang diproses? (untuk menyembunyikan tombol tertentu)
  const statusStr = String(order?.status || "").toLowerCase();
  const isProcessing = statusStr.includes("diproses");

  if (loading && !order) {
      return (
          <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
              <ActivityIndicator size="large" color="#2E7D32"/>
          </View>
      )
  }

  if (!order) {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={22} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Detail Pesanan</Text>
            </View>
            <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
                <Text style={{color:'#666'}}>Pesanan tidak ditemukan.</Text>
            </View>
        </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Pesanan</Text>
      </View>

      <ScrollView contentContainerStyle={{paddingBottom: 100}} showsVerticalScrollIndicator={false}>

        {/* INFO HEADER */}
        <View style={styles.card}>
            <View style={styles.row}>
              <Image
                source={{ uri: "https://cdn-icons-png.flaticon.com/512/847/847969.png" }}
                style={styles.avatar}
              />
              <View>
                <Text style={styles.date}>{formatDate(order.created_at)}</Text>
                {/* Menampilkan Nama */}
                <Text style={styles.store}>{namaUser}</Text>
              </View>
            </View>
            
            <View style={localStyles.divider} />
            
            <View style={localStyles.rowBetween}>
                <Text style={localStyles.label}>No. Pesanan</Text>
                {/* Mengambil 8 Karakter UUID */}
                <Text style={localStyles.valueBold}>{`ORD-#${String(order.id).substring(0, 8).toUpperCase()}`}</Text>
            </View>
            <View style={localStyles.rowBetween}>
                <Text style={localStyles.label}>Jumlah Pengiriman</Text>
                <Text style={localStyles.value}>1 Pengiriman</Text>
            </View>
        </View>

        {/* ALAMAT */}
        <View style={styles.card}>
            <View style={{marginBottom: 12}}>
                <Text style={localStyles.label}>Alamat Toko</Text>
                <Text style={localStyles.valueBold}>2J78 - CISAAT SUKABUMI</Text>
            </View>
            <View style={localStyles.divider} />
            <View style={{marginTop: 12}}>
                <Text style={localStyles.label}>Alamat Pengiriman</Text>
                <Text style={localStyles.valueBold}>Rumah Ibu</Text>
                <Text style={localStyles.value}>Jl. Puspa Mekar No.21, Sukabumi</Text>
            </View>
        </View>

        {/* INFO PENGIRIMAN & PRODUK */}
        <View style={styles.card}>
            <View style={localStyles.rowBetween}>
                <View style={{flexDirection:'row', alignItems:'center', gap: 6}}>
                    <Ionicons name="time-outline" size={18} color="#2E7D32"/>
                    <Text style={{fontWeight:'bold', color:'#333'}}>Pengiriman Instan</Text>
                </View>
                <View style={localStyles.badgeYellow}>
                    <Text style={localStyles.badgeText}>{order.status || "Sedang Diproses"}</Text>
                </View>
            </View>

            <View style={{marginVertical: 12}}>
                <Text style={localStyles.label}>Penerima Paket</Text>
                <Text style={localStyles.valueBold}>{namaUser}</Text>
            </View>

            <View style={localStyles.divider} />

            <View style={[localStyles.rowBetween, {paddingVertical: 12}]}>
                <View>
                    <Text style={localStyles.label}>No. Pengiriman</Text>
                    {/* Menggunakan fungsi generateShortTrackingID */}
                    <Text style={localStyles.valueBold}>{generateShortTrackingID(order.id)}</Text>
                </View>
                <TouchableOpacity onPress={() => router.push({ pathname: "/lacak", params: { orderId: order.id } })}>
                    <Text style={localStyles.linkOrange}>Lacak {'>'}</Text>
                </TouchableOpacity>
            </View>
            {/* ... Sisa kode sama ... */}
            
            <View style={localStyles.divider} />

            <View style={[localStyles.rowBetween, {paddingVertical: 12}]}>
                 <View>
                    <Text style={localStyles.label}>Pengiriman Maksimal</Text>
                    <Text style={localStyles.value}>{formatMaxDeliveryDate(order.created_at)}</Text>
                    <Text style={localStyles.value}>{getEstimasiWaktu(order.created_at)}</Text>
                </View>
                
                <TouchableOpacity onPress={() => setShowProducts(!showProducts)}>
                    <Text style={localStyles.linkOrange}>{listItems.length} Produk {'>'}</Text>
                </TouchableOpacity>
            </View>

            {showProducts && (
                <View style={{ marginTop: 10, backgroundColor:'#f9f9f9', padding:10, borderRadius:8 }}>
                    {listItems.map((item, index) => {
                        const p = item._produk || item.produk_data || item;
                        let imageSource = { uri: "https://placehold.co/100x100/png?text=IMG" };
                        const rawImg = p.foto_produk || p.image || p.gambar || item.image || item.foto_produk;
                        
                        if(rawImg) {
                            if(typeof rawImg === 'string') {
                                imageSource = { uri: rawImg };
                            } else if(typeof rawImg === 'number') {
                                // Handle require() result (number = resource ID)
                                imageSource = rawImg;
                            } else if(rawImg.url) {
                                imageSource = { uri: rawImg.url };
                            } else if(rawImg.uri) {
                                imageSource = rawImg;
                            }
                        }

                        const namaProduk = p.nama_produk || p.nama || item.nama_produk || "Produk";
                        const price = Number(item.harga_saat_ini || p.harga || item.harga || 0);

                        return (
                            <View key={index} style={{ flexDirection: 'row', marginBottom: 12, alignItems: 'center' }}>
                                <Image source={imageSource} style={styles.productImage} resizeMode="cover"/>
                                <View style={{ flex: 1, marginLeft: 10 }}>
                                    <Text style={styles.product}>{namaProduk}</Text>
                                    <Text style={styles.qty}>{item.qty} x Rp {price.toLocaleString('id-ID')}</Text>
                                </View>
                            </View>
                        )
                    })}
                </View>
            )}
        </View>

        {!isProcessing && (
          <View style={{ paddingHorizontal: 14, marginTop: 10 }}>
              <TouchableOpacity 
                  style={localStyles.outlineButton}
                  onPress={() => router.push({ 
                      pathname: '/ulasan', 
                      params: { orderId: order?.id } 
                  })}
              >
                  <Text style={localStyles.outlineText}>Lihat Ulasan</Text>
              </TouchableOpacity>
          </View>
        )} 

      </ScrollView>

      {!isProcessing && (
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={styles.buttomBar}
            onPress={async () => {
              if (listItems.length > 0) {
                try {
                  await Promise.all(
                    listItems.map(async (it) => {
                      const p = it._produk || it.produk || it.produk_data || it;
                      const prodId = p.id || it.product_id || it.id;

                      await addToCart({
                        id: String(prodId),
                        nama: p.nama_produk || p.nama || it.nama || "Produk",
                        harga: Number(p.harga || it.harga_saat_ini || it.harga || p.harga || 0),
                        image:
                          (p.foto_produk && (typeof p.foto_produk === 'string' ? p.foto_produk : p.foto_produk.url)) ||
                          p.image ||
                          p.gambar ||
                          undefined,
                        berat: p.berat || it.berat || "1kg",
                        jenis: p.kategori || p.jenis || it.jenis || "Umum",
                      });
                    })
                  );

                  router.push('/cart');
                } catch (e) {
                  console.error('Gagal beli lagi:', e);
                  alert('Gagal tambahkan produk ke keranjang.');
                }
              } else {
                alert('Tidak ada item untuk dibeli lagi.');
              }
            }}
          >
            <Text style={styles.primaryText}>Beli Lagi</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

// === LOCAL STYLES ===
const localStyles = StyleSheet.create({
    statusBanner: {
        backgroundColor: '#FFF59D',
        paddingVertical: 10,
        alignItems: 'center',
        marginBottom: 10,
    },
    statusBannerText: {
        color: '#F57F17',
        fontWeight: 'bold',
        fontSize: 14,
    },
    divider: {
        height: 1,
        backgroundColor: '#EEEEEE',
        marginVertical: 10,
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    label: {
        fontSize: 12,
        color: '#888',
        marginBottom: 2,
    },
    value: {
        fontSize: 14,
        color: '#333',
    },
    valueBold: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
    },
    badgeYellow: {
        backgroundColor: '#FFF59D',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#F9A825',
    },
    linkOrange: {
        color: '#F97316',
        fontWeight: 'bold',
        fontSize: 14,
    },
    outlineButton: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#F97316',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20,
    },
    outlineText: {
        color: '#F97316',
        fontWeight: 'bold',
        fontSize: 16,
    }
});

// === HELPER FUNCTIONS ===
const formatDate = (timestamp) => {
    if (!timestamp) return "-";
    const date = new Date(timestamp); 
    return date.toLocaleDateString("id-ID", {
        day: 'numeric', month: 'long', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    }) + " WIB";
};

const formatMaxDeliveryDate = (timestamp) => {
    if (!timestamp) return "-";
    const date = new Date(timestamp);
    return date.toLocaleDateString("id-ID", {
        weekday: 'long', 
        day: 'numeric',  
        month: 'long',   
        year: 'numeric'  
    });
};

const getEstimasiWaktu = (timestamp) => {
    if (!timestamp) return "-";
    const start = new Date(timestamp);
    const end = new Date(start.getTime() + 30 * 60 * 1000); 
    const fmt = (d) => {
        const h = d.getHours().toString().padStart(2, '0');
        const m = d.getMinutes().toString().padStart(2, '0');
        return `${h}.${m}`;
    };
    return `${fmt(start)} - ${fmt(end)} WIB`;
};

// 👇 Fungsi Generator Nomor Resi (Tracking ID)
const generateShortTrackingID = (id) => {
    if (!id) return "JP-DATA";
    
    // Jika ID Angka (1, 2, 3) -> Pakai logika tambah
    if (!isNaN(id)) {
        return `JP-${Number(id) + 8000}`;
    }

    // Jika ID UUID (String) -> Ambil 6 Karakter Depan
    // Kalau mau disamakan 8 huruf, ganti angka 6 jadi 8
    return `JP-${String(id).substring(0, 6).toUpperCase()}`;
};