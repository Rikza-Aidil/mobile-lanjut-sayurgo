import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const BASE_URL = "https://x8ki-letl-twmt.n7.xano.io/api:FQ41T6Ks"; // Ganti dengan Base URL dari Xano

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach Authorization header automatically (jika token tersedia)
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem("userToken");
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.warn("Gagal ambil token dari storage:", e);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor respons untuk penanganan kesalahan sederhana
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    console.error("Terjadi kesalahan pada API. Status:", status);
    return Promise.reject(error);
  }
);

