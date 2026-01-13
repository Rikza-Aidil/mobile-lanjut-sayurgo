import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Tambah AsyncStorage
import axios from 'axios'; // Tambah Axios
import { router } from 'expo-router';
import React, { useContext, useEffect, useState } from 'react'; // Tambah useState & useEffect
import { Text, TouchableOpacity, View } from 'react-native';

// Pastikan path styles ini sesuai dengan file kamu
import styles from '../styles/detailprofileStyles';

// 👇 Import AuthContext
import { AuthContext } from "../context/AuthContext";

export default function DetailProfileScreen() {
  // 1. AMBIL TOKEN DARI CONTEXT
  const { user, login: contextLogin } = useContext(AuthContext);

  // 2. STATE UNTUK DATA FRESH DARI DATABASE
  const [profileData, setProfileData] = useState(null);

  // 3. LOGIKA AMBIL DATA LANGSUNG (Supaya nama & no hp update)
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        let token = user?.token;
        // Jika token di context kosong, cari di memori HP
        if (!token) {
          token = await AsyncStorage.getItem('userToken');
        }
        
        if (token) {
          const API_URL = "https://x8ki-letl-twmt.n7.xano.io/api:FQ41T6Ks/auth/me";
          const response = await axios.get(API_URL, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setProfileData(response.data); // Simpan data terbaru

          // Update context supaya data user sinkron
          if (contextLogin) {
            // Pastikan token tetap disimpan
            contextLogin({ ...user, ...response.data, token });
          }
        }
      } catch (error) {
        console.log("Gagal load detail profile:", error);
      }
    };

    fetchUserData();
  }, [user]);

  // Data yang ditampilkan: Prioritas dari Database (profileData), kalau belum ada pakai Context (user)
  const displayData = profileData || user;

  const renderRow = (label, value) => (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || "-"}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header & Avatar (Sama Persis) */}
      <View style={styles.header}>
         <TouchableOpacity onPress={() => router.back()}>
             <Ionicons name="arrow-back" size={22} color="#fff" />
         </TouchableOpacity>
         <Text style={styles.headerTitle}>Profile Saya</Text>
      </View>

      {/* Info Profil */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Info Profil</Text>
          <TouchableOpacity onPress={() => router.push('/ubahprofile')}>
             <Text style={styles.editText}>Ubah</Text>
          </TouchableOpacity>
        </View>

        {/* 👇 DATA SUDAH SESUAI DENGAN DATABASE */}
        {renderRow('Nama', displayData?.nama)}
        {renderRow('Nomor Telepon', displayData?.no_telepon)}
        {renderRow('Email', displayData?.email)}
        {renderRow('Alamat', displayData?.alamat)}
      </View>
    </View>
  );
}