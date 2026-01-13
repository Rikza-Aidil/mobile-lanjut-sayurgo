import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { router } from 'expo-router';
import React, { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import styles from '../styles/UbahProfileStyles';

export default function UbahProfile() {
  const { user, login: contextLogin } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ nama: '', no_telepon: '', email: '', alamat: '' });

  useEffect(() => {
    let mounted = true;
    const fetchProfile = async () => {
      try {
        const token = user?.token || (await AsyncStorage.getItem('userToken'));
        if (token) {
          const API_URL = 'https://x8ki-letl-twmt.n7.xano.io/api:FQ41T6Ks/auth/me';
          const res = await axios.get(API_URL, { headers: { Authorization: `Bearer ${token}` } });
          if (!mounted) return;
          const data = res.data || {};
          setForm({
            nama: data.nama || user?.nama || '',
            no_telepon: data.no_telepon || user?.no_telepon || '',
            email: data.email || user?.email || '',
            alamat: data.alamat || user?.alamat || '',
          });
        } else {
          setForm({
            nama: user?.nama || '',
            no_telepon: user?.no_telepon || '',
            email: user?.email || '',
            alamat: user?.alamat || '',
          });
        }
      } catch (e) {
        console.warn('Gagal ambil profile:', e);
        setForm({
          nama: user?.nama || '',
          no_telepon: user?.no_telepon || '',
          email: user?.email || '',
          alamat: user?.alamat || '',
        });
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchProfile();
    return () => (mounted = false);
  }, [user]);

  const handleChange = (key, value) => setForm((s) => ({ ...s, [key]: value }));

  const handleSave = async () => {
    // Basic validation
    if (!form.nama || !form.email) {
      Alert.alert('Perhatian', 'Nama dan email wajib diisi.');
      return;
    }

    setSaving(true);
    try {
      const token = user?.token || (await AsyncStorage.getItem('userToken'));
      // Optimistically update local context
      if (contextLogin) {
        contextLogin({ ...user, ...form, token });
      }

      if (token) {
        const API_URL = 'https://x8ki-letl-twmt.n7.xano.io/api:FQ41T6Ks/auth/me';
        // Try PATCH, if fails fallback to POST
        await axios.patch(API_URL, form, { headers: { Authorization: `Bearer ${token}` } });
      }

      Alert.alert('Sukses', 'Profil berhasil diperbarui.');
      router.replace('/detailprofile');
    } catch (e) {
      console.error('Gagal simpan profile:', e);
      Alert.alert('Gagal', 'Tidak dapat menyimpan perubahan.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Ubah Profil</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Data Diri</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Nama</Text>
              <TextInput style={styles.input} value={form.nama} onChangeText={(v) => handleChange('nama', v)} />
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Nomor Telepon</Text>
              <TextInput style={styles.input} value={form.no_telepon} onChangeText={(v) => handleChange('no_telepon', v)} keyboardType="phone-pad" />
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Email</Text>
              <TextInput style={styles.input} value={form.email} onChangeText={(v) => handleChange('email', v)} keyboardType="email-address" autoCapitalize="none" />
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Alamat</Text>
              <TextInput style={[styles.input, { minHeight: 80 }]} value={form.alamat} onChangeText={(v) => handleChange('alamat', v)} multiline />
            </View>

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={saving}>
              {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveText}>Simpan</Text>}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
} 