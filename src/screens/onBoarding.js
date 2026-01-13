import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function WelcomeOnboarding() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topGreen}>
        <View style={styles.imageWrapper}>
          <Image
            source={require('../../assets/images/pedagang.png')}
            style={styles.heroImage}
            resizeMode="cover"
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}><Text style={styles.titleMain}>Sayur.</Text><Text style={styles.titleAccent}>Go</Text></Text>
        <Text style={styles.subtitle}>Temukan bahan pangan segar hanya disini. Segarnya sampai rumah anda</Text>

        <TouchableOpacity style={styles.button} onPress={() => router.replace('/login') }>
          <Text style={styles.buttonText}>Ayo Belanja</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FAFAFA'
  },
  topGreen: {
    height: '40%',
    backgroundColor: '#2E7D32',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  imageWrapper: {
    width: width,
    alignItems: 'center',
    marginBottom: -140,
  },
  heroImage: {
    width: 350,
    height: 250,
    borderRadius: 0,
    backgroundColor: 'transparent',
    borderWidth: 4,
    borderColor: '#2E7D32',
    marginTop: -30,
    marginBottom: 80,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 64,
    borderTopRightRadius: 64,
    paddingTop: 48,
    paddingBottom: 55,
    paddingHorizontal: 28,
    alignItems: 'center',
    overflow: 'hidden'
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginTop: 9,
    marginBottom: 6,
    color: '#2E7D32'
  },
  titleMain: {
    color: '#2E7D32',
    marginTop: 8,
  },
  titleAccent: {
    color: '#FFA500'
  },
  subtitle: {
    fontSize: 14,
    marginTop: 6,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 18,
    lineHeight: 20
  },
  button: {
    marginTop: 28,
    backgroundColor: '#FFA500',
    paddingHorizontal: 35,
    paddingVertical: 12,
    borderRadius: 24,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15
  }
});