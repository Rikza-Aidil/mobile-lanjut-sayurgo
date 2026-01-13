import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useContext } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

// --- HOOKS & COMPONENTS ---
import AddToCartPopup from "../component/AddToCartPopup"; // 👈 1. IMPORT POPUP NYA
import { useAddToCart } from "../hooks/useAddToCart";

// --- STYLES ---
import styles from "../styles/detailproductStyles";

// --- CONTEXT ---
import { FavoriteContext } from "../context/FavoriteContext";

export default function DetailProductScreen() {
    const params = useLocalSearchParams();
    const router = useRouter();
    
    // Favorite context (hooked into global favorites)
    const { toggleFavorite, isFavorite } = useContext(FavoriteContext);

    // 👇 2. AMBIL 'showPopup' DARI HOOK
    const { addToCart, showPopup } = useAddToCart(); 

    // 1. NORMALISASI DATA

    const fallbackImage = require("../../assets/images/vegetables.png");
    let finalImage = fallbackImage;

    // Logic Gambar: Prioritaskan params.foto_produk
    if (params.foto_produk) {
        if (typeof params.foto_produk === 'string' && params.foto_produk.startsWith('http')) {
             finalImage = { uri: params.foto_produk };
        } else {
             finalImage = { uri: params.foto_produk };
        }
    }

    const product = {
        id: params.id, 
        nama: params.nama || params.nama_produk || "Tanpa Nama",
        harga: params.harga ? Number(params.harga) : 0, 
        berat: params.berat || "1 kg",
        jenis: params.jenis || "Umum",
        deskripsi: params.deskripsi || "Produk segar pilihan dengan kualitas terbaik langsung dari petani.",
        image: finalImage
    };

    // Fav state derived from context
    const favorited = isFavorite(product.id);

    // Loading State
    if (!product.id) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" }}>
                <Text>Loading data produk...</Text>
            </View>
        );
    }

    // 2. FUNGSI CART & BUY (VIA HOOK)
    
    const handleAddToCart = () => {
        // Panggil fungsi dari Hook useAddToCart
        // (Popup otomatis muncul karena logicnya ada di dalam hook ini)
        addToCart({
            id: product.id,
            nama: product.nama,
            harga: product.harga,
            image: product.image,
            berat: product.berat,
            jenis: product.jenis,
        });
        
        // Alert dihapus, diganti popup
    };

    const handleBuyNow = () => {
        const buyItem = { ...product, qty: 1 };
        
        // Simpan ke database via Hook
        addToCart({
            id: product.id,
            nama: product.nama,
            harga: product.harga,
            image: product.image,
            berat: product.berat,
            jenis: product.jenis,
        });
        
        // Ke halaman Checkout
        router.push({ 
            pathname: "/checkout", 
            params: { items: JSON.stringify([buyItem]) } 
        });
    };

    return (
        <View style={styles.container}>
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={20} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Detail Produk</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* IMAGE */}
                <View style={styles.imageWrapper}>
                    <Image
                        source={product.image}
                        style={styles.productImage}
                        resizeMode="contain"
                    />
                </View>

                {/* CONTENT */}
                <View style={styles.contentCard}>
                    <Text style={styles.productName}>{product.nama}</Text>
                    
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5 }}>
                        <Text style={styles.productWeight}>{product.berat}</Text>
                        <Text style={{ color: '#2ecc71', fontWeight: 'bold' }}>{product.jenis}</Text>
                    </View>

                    <Text style={styles.price}>
                        Rp {product.harga.toLocaleString('id-ID')}
                    </Text>

                    <View style={{ height: 1, backgroundColor: '#eee', marginVertical: 15 }} />

                    {/* Pengiriman */}
                    <View style={styles.shippingRow}>
                      <Ionicons name="bicycle" size={20} color="#2ECC71" style={{ marginRight: 10 }} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.shippingTitle}>Pengiriman</Text>
                        <Text style={styles.shippingSubtitle}><Text style={{ fontWeight: '700' }}>Instant Delivery</Text> • bebas ongkir minimal 10 KM</Text>
                      </View>
                    </View>

                    <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 5 }}>Deskripsi</Text>
                    <Text style={styles.description}>
                        {product.deskripsi}
                    </Text>
                </View>
            </ScrollView>

            {/* BOTTOM BAR */}
            <View style={styles.bottomBar}>
                <TouchableOpacity
                    style={styles.addCartButtonFull}
                    onPress={handleAddToCart}
                    activeOpacity={0.85}
                >
                    <Ionicons name="cart-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
                    <Text style={styles.buttonText}>Keranjang</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.iconButton, favorited ? styles.favorited : null]}
                    onPress={() => toggleFavorite({ id: product.id, nama: product.nama, harga: product.harga, image: typeof product.image === 'string' ? product.image : product.image, berat: product.berat, jenis: product.jenis })}
                    activeOpacity={0.85}
                >
                    <Ionicons name={favorited ? "heart" : "heart-outline"} size={20} color={favorited ? "#fff" : "#F97316"} />
                </TouchableOpacity>
            </View>

            {/* 👇 3. PASANG POPUP DISINI (PALING BAWAH) */}
            <AddToCartPopup visible={showPopup} />
        </View>
    );
}