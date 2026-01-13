import { Redirect } from 'expo-router';
import React from 'react';

export default function Index() {
  // Memaksa aplikasi selalu mulai pada halaman welcome saat dijalankan
  return <Redirect href="/welcome" />;
}