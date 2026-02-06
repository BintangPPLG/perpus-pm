import { Image } from 'expo-image';
import { Link, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { categories, news } from '@/constants/libraryData';
import { useSession } from '@/contexts/SessionContext';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useSession();
  const [search, setSearch] = useState('');

  const gradient = useMemo(
    () => ({
      backgroundColor: '#1d4ed8',
    }),
    [],
  );

  const handleProtectedClick = () => {
    if (!user) {
      router.push('/login');
      return;
    }
    router.push('/dashboard/index');
  };

  const handleCategoryPress = (category: string) => {
    if (!user) {
      router.push('/login');
      return;
    }
    router.push(`/dashboard/search?category=${encodeURIComponent(category)}`);
  };

  const handleSearch = () => {
    if (!search.trim()) return;
    if (!user) {
      router.push('/login');
      return;
    }
    router.push(`/dashboard/search?query=${encodeURIComponent(search)}`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
        {/* NAVBAR */}
        <View style={styles.navbar}>
          <Text style={styles.logo}>Perpustakaan TB</Text>
          <Link href="/login" style={styles.navLogin}>
            Login
          </Link>
        </View>

        {/* HERO */}
        <View style={[styles.hero, gradient]}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Perpustakaan Digital Taruna Bhakti</Text>
            <Text style={styles.heroSubtitle}>
              Akses ribuan koleksi buku digital secara cepat, modern, dan gratis. Tingkatkan literasi
              dengan teknologi yang lebih maju.
            </Text>
            <View style={styles.searchRow}>
              <TextInput
                placeholder="Cari buku, kategori, atau penulis..."
                placeholderTextColor="#cbd5f5"
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
                onSubmitEditing={handleSearch}
                returnKeyType="search"
              />
              <Text style={styles.searchButton} onPress={handleSearch}>
                🔍 Cari
              </Text>
            </View>
            <Text style={styles.primaryButton} onPress={() => router.push('/login')}>
              Masuk untuk Akses Buku
            </Text>
          </View>
        </View>

        {/* KOLEKSI */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Koleksi Perpustakaan</Text>
          <View style={styles.grid}>
            {categories.map((item) => (
              <Text key={item.title} style={styles.card} onPress={() => handleCategoryPress(item.title)}>
                <Text style={styles.cardIcon}>{item.icon}</Text>
                {'\n'}
                <Text style={styles.cardTitle}>{item.title}</Text>
                {'\n'}
                <Text style={styles.cardDesc}>{item.desc}</Text>
              </Text>
            ))}
          </View>
        </View>

        {/* BERITA */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Berita & Informasi Sekolah</Text>
          <View style={styles.newsGrid}>
            {news.map((item) => (
              <View key={item.title} style={styles.newsCard}>
                <Image source={{ uri: item.image }} style={styles.newsImage} contentFit="cover" />
                <View style={styles.newsBody}>
                  <Text style={styles.newsTitle}>{item.title}</Text>
                  <Text style={styles.newsDate}>{item.date}</Text>
                  <Text style={styles.newsDesc}>{item.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ABOUT */}
        <View style={styles.about}>
          <Text style={styles.sectionTitle}>Tentang Perpustakaan</Text>
          <Text style={styles.aboutText}>
            Perpustakaan Digital Taruna Bhakti dibangun sebagai dukungan terhadap proses belajar siswa
            dengan menghadirkan akses mudah ke ribuan buku digital, materi pelajaran, hingga informasi
            sekolah terbaru. Dengan tampilan modern dan fitur interaktif, perpustakaan digital ini
            mengajak siswa untuk meningkatkan minat baca melalui teknologi.
          </Text>
          <Text style={styles.primaryButton} onPress={handleProtectedClick}>
            Mulai Jelajahi Buku
          </Text>
        </View>

        <Text style={styles.footer}>
          © {new Date().getFullYear()} Perpustakaan Digital Taruna Bhakti. All Rights Reserved.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f3f4f6' },
  container: { flex: 1 },
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1e3a8a',
  },
  logo: { color: 'white', fontSize: 18, fontWeight: '700', flexShrink: 0 },
  navLogin: {
    color: '#1e3a8a',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    fontWeight: '700',
  },
  hero: { paddingHorizontal: 16, paddingTop: 28, paddingBottom: 32 },
  heroContent: { gap: 12, alignItems: 'center' },
  heroTitle: {
    color: 'white',
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
  },
  heroSubtitle: {
    color: '#e0e7ff',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  searchRow: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 900,
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#111827',
  },
  searchButton: {
    backgroundColor: '#0f172a',
    color: 'white',
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontWeight: '700',
  },
  primaryButton: {
    backgroundColor: 'white',
    color: '#1d4ed8',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    fontWeight: '800',
    overflow: 'hidden',
  },
  section: { paddingHorizontal: 16, paddingVertical: 18 },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1e3a8a',
    textAlign: 'center',
    marginBottom: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#dbeafe',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 2,
  },
  cardIcon: { fontSize: 30 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1d4ed8' },
  cardDesc: { fontSize: 13, color: '#4b5563' },
  newsGrid: { gap: 12 },
  newsCard: {
    backgroundColor: 'white',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#dbeafe',
    overflow: 'hidden',
  },
  newsImage: { width: '100%', height: 160 },
  newsBody: { padding: 14, gap: 6 },
  newsTitle: { fontWeight: '700', color: '#1d4ed8', fontSize: 16 },
  newsDate: { color: '#6b7280', fontSize: 12 },
  newsDesc: { color: '#374151', fontSize: 13 },
  about: {
    marginHorizontal: 16,
    marginVertical: 12,
    padding: 18,
    backgroundColor: '#e0f2fe',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#bfdbfe',
    gap: 10,
  },
  aboutText: {
    fontSize: 14,
    color: '#1f2937',
    lineHeight: 21,
    textAlign: 'center',
  },
  footer: {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: 12,
    marginTop: 16,
    marginBottom: 24,
  },
});

