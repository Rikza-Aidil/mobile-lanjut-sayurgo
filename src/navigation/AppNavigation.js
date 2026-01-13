import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Image } from 'react-native';

// 👇 IMPORT SCREEN (Pastikan path folder benar)
import CartScreen from "../screens/CartScreen";
import DetailProductScreen from '../screens/DetailProductScreen'; // Perbaiki nama/path jika perlu
import ExploreScreen from '../screens/ExploreScreen';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';

// 👇 IMPORT SCREEN BARU KITA
import CheckOutScreen from '../screens/CheckOutScreen';
import DetailPesanan from '../screens/DetailPesanan';
import RiwayatPesananScreen from '../screens/RiwayatPesananScreen';
import UbahProfile from '../screens/UbahProfile';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// 1. BUAT NAVIGASI TAB (MENU BAWAH)
function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#2E7D32',
        tabBarInactiveTintColor: '#9E9E9E',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopLeftRadius: 25,
          borderTopRightRadius: 25,
          height: 65,
          paddingBottom: 10,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowOffset: { width: 0, height: -2 },
          shadowRadius: 5,
          elevation: 5,
        },
        tabBarIcon: ({ focused }) => {
          let iconPath;

          if (route.name === 'Home') {
            iconPath = require('../../assets/icons/home.png');
          } else if (route.name === 'Explore') {
            iconPath = require('../../assets/icons/search.png'); // Ganti icon search jika ada
          } else if (route.name === 'Cart') {
            iconPath = require('../../assets/icons/cart.png');
          } else if (route.name === 'Riwayat') {
            // 👇 Icon untuk Riwayat (Ganti dengan icon pesanan/history kamu)
            iconPath = require('../../assets/icons/order.png'); 
          } else if (route.name === 'Profile') {
            iconPath = require('../../assets/icons/user.png');
          }

          // Fallback jika icon belum ada, pakai default (misal user.png) biar ga error
          if (!iconPath) iconPath = require('../../assets/icons/user.png');

          return (
            <Image
              source={iconPath}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? '#2E7D32' : '#9E9E9E',
              }}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      {/* 👇 GANTI PesananScreen LAMA DENGAN RIWAYAT PESANAN BARU */}
      <Tab.Screen name="Riwayat" component={RiwayatPesananScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// 2. BUAT NAVIGASI UTAMA (STACK)
// Ini membungkus Tab + Halaman Detail (Checkout, Detail Produk, dll)
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        
        {/* Menu Utama (Tab) */}
        <Stack.Screen name="MainTabs" component={MainTabs} />

        {/* Halaman Detail (Tidak ada Tab Bar di halaman ini) */}
        <Stack.Screen name="DetailProduct" component={DetailProductScreen} />
        <Stack.Screen name="Checkout" component={CheckOutScreen} />
        <Stack.Screen name="DetailPesanan" component={DetailPesanan} />
        <Stack.Screen name="UbahProfile" component={UbahProfile} />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}