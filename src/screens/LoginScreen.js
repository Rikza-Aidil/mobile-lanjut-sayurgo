
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useContext, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useContext(AuthContext); 
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    // 1. Validasi Input
    if (!email || !password) {
      Alert.alert("Peringatan", "Email dan Kata Sandi wajib diisi!");
      return;
    }

    setLoading(true);

    const AUTH_URL = 'https://x8ki-letl-twmt.n7.xano.io/api:FQ41T6Ks/auth/login';

    try {
      console.log("Mencoba login ke:", AUTH_URL);

      // 2. Request ke API
      const response = await axios.post(AUTH_URL, {
        email: email,
        password: password
      }, { timeout: 10000 });

      const result = response.data;

      // 3. Login Sukses
      if (result.authToken) {
        console.log("Login Sukses!");
        
        const userData = result.user || {};
        // Ambil profil otoritatif dari API menggunakan token yang kita dapat
        let profileFromApi = userData;
        try {
          const PROFILE_URL = 'https://x8ki-letl-twmt.n7.xano.io/api:FQ41T6Ks/auth/me';
          const profileRes = await axios.get(PROFILE_URL, { headers: { Authorization: `Bearer ${result.authToken}` } });
          if (profileRes && profileRes.data) {
            profileFromApi = profileRes.data;
            console.log('Fetched profile after login:', profileFromApi);
          }
        } catch (err) {
          console.warn('Gagal ambil profile setelah login, pakai data dari response login:', err.message || err);
        }

        // Normalisasi dan simpan ke context
        const userToStore = {
          id: profileFromApi.id || userData.id,
          nama: profileFromApi.nama || userData.nama,
          email: profileFromApi.email || userData.email,
          foto: profileFromApi.foto_profil || profileFromApi.foto || userData.foto_profil || null,
          no_telepon: profileFromApi.no_telepon || userData.no_telepon || null,
          token: result.authToken
        };

        login(userToStore);
        
        Alert.alert("Berhasil", `Selamat datang, ${userToStore.nama || 'User'}!`);
        
        setTimeout(() => {
            router.replace('/(tabs)');
        }, 500);
      } 

    } catch (error) {
      console.error("Login Error:", error);
      
      // 👇 BAGIAN INI YANG DIUBAH SESUAI PERMINTAAN 👇
      if (error.response) {
          // Error 401/400 dari Xano (Salah password atau Email tidak ada)
          // Xano biasanya mengirim pesan: "Incorrect email or password" atau "Unable to locate user..."
          const pesanServer = error.response.data.message || "";

          if (
            pesanServer.includes("Incorrect") || 
            pesanServer.includes("not found") || 
            pesanServer.includes("locate")
          ) {
              // Pesan khusus permintaan Anda
              Alert.alert("Gagal Masuk", "Akun tidak terdaftar atau kata sandi salah.");
          } else {
              // Error lain dari server
              Alert.alert("Gagal", pesanServer);
          }
      } else if (error.code === 'ECONNABORTED') {
          Alert.alert("Timeout", "Koneksi lambat. Periksa internet Anda.");
      } else if (error.request) {
          Alert.alert("Koneksi Error", "Tidak dapat terhubung ke server.");
      } else {
          Alert.alert("Error", error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // --- TAMPILAN (TIDAK BERUBAH) ---
  return (
    <SafeAreaView style={styles.container}>
       <View style={{ flex: 1 }}>
        <View style={styles.header}>
            <Text style={styles.title}>Halo!</Text>
            <Text style={styles.subtitleHeader}>Selamat Datang di <Text style={styles.subtitleAccent}>Sayur.</Text><Text style={styles.goAccent}>Go</Text></Text>
        </View>
        
        <View style={styles.whiteCurve} />
        
        <View style={styles.card}>
            {/* Input Email */}
            <View style={styles.inputRow}>
                <Ionicons name="mail-outline" size={20} color="#F39C1E" />
                <TextInput 
                    placeholder="Email" 
                    style={styles.input} 
                    onChangeText={setEmail} 
                    value={email} 
                    autoCapitalize="none"
                    keyboardType="email-address"
                />
            </View>

            {/* Input Password */}
            <View style={styles.inputRow}>
                <Ionicons name="lock-closed-outline" size={20} color="#F39C1E" />
                <TextInput 
                    placeholder="Kata Sandi" 
                    style={styles.input} 
                    secureTextEntry 
                    onChangeText={setPassword} 
                    value={password}
                />
            </View>

            {/* Button */}
            <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                {loading ? (
                    <ActivityIndicator color="#fff"/> 
                ) : (
                    <Text style={styles.buttonText}>Masuk</Text>
                )}
            </TouchableOpacity>

            <View style={{marginTop:20, alignItems:'center'}}>
                <Text style={{color:'#999', fontSize: 12}}>Gunakan email & password yang terdaftar di Xano</Text>
            </View>
        </View>
       </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#388E3C' },
  header: { height: 240, paddingHorizontal: 28, paddingTop: 80, justifyContent: 'flex-start' },
  title: { fontSize: 36, fontWeight: '800', color: '#fff', marginBottom:6 },
  subtitleHeader: { color: '#FFFFFF', fontSize: 16, marginTop: 4 },
  subtitleAccent: { color: '#FFFFFF' },
  goAccent: { color: '#FF9F1C', fontWeight: '700' },
  whiteCurve: { position: 'absolute', top: 420, width: '180%', height: 80, backgroundColor: '#fff', borderTopLeftRadius: 300, borderTopRightRadius: 300, alignSelf: 'center', zIndex: 0, transform: [{ scaleX: 1.05 }], overflow: 'hidden' },
  card: { flex: 1, backgroundColor: '#fff', marginTop: -10, borderTopLeftRadius: 90, borderTopRightRadius: 90, paddingHorizontal: 24, paddingTop: 40, zIndex: 99 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8DFC1', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 14, marginBottom: 14 },
  input: { flex: 1, marginLeft: 10, fontSize: 16, color: '#333' },
  button: { backgroundColor: '#FF9F1C', paddingVertical: 16, borderRadius: 18, alignItems: 'center', marginTop: 10, elevation: 5, shadowColor:'#000', shadowOpacity:0.1, shadowRadius:4 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});