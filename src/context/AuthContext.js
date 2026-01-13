import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cek login saat aplikasi dibuka
  useEffect(() => {
    const loadUserData = async () => {
      try {
        // 1) Coba ambil session yang disimpan
        const storedUserRaw = await AsyncStorage.getItem('user_session');
        const storedToken = await AsyncStorage.getItem('userToken');
        let candidate = storedUserRaw ? JSON.parse(storedUserRaw) : null;

        // 2) Jika token ada (baik di session maupun di storage terpisah), ambil profile terbaru dari server
        const token = candidate?.token || storedToken;
        if (token) {
          try {
            const API_URL = 'https://x8ki-letl-twmt.n7.xano.io/api:FQ41T6Ks/auth/me';
            const res = await axios.get(API_URL, { headers: { Authorization: `Bearer ${token}` } });
            const profile = res.data || {};
            // Gabungkan profile server dengan token & simpan ke context
            const merged = { ...candidate, ...profile, token };
            setUser(merged);
            // Persist kembali supaya bentuknya konsisten
            await AsyncStorage.setItem('user_session', JSON.stringify(merged));
            await AsyncStorage.setItem('userToken', token);
            return;
          } catch (err) {
            console.warn('Gagal refresh profile saat startup:', err.message || err);
            // fallback ke candidate kalau ada
            if (candidate) setUser(candidate);
            return;
          }
        }

        // 3) Jika tidak ada token, gunakan storedUser apa adanya
        if (candidate) setUser(candidate);
      } catch (error) {
        console.error('Gagal memuat data user:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, []);

  // Fungsi Login
  const login = async (userData) => {
    setUser(userData);
    try {
      await AsyncStorage.setItem('user_session', JSON.stringify(userData));
      // Simpan juga token terpisah agar mudah diambil oleh apiClient / screens lain
      if (userData && userData.token) {
        await AsyncStorage.setItem('userToken', userData.token);
      }
    } catch (error) {
      console.error("Gagal menyimpan login:", error);
    }
  };

  // Fungsi Logout
  const logout = async () => {
    setUser(null);
    try {
      await AsyncStorage.removeItem('user_session');
      await AsyncStorage.removeItem('userToken');
    } catch (error) {
      console.error("Gagal logout:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};