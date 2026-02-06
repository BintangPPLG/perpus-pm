import { Image } from 'expo-image';
import { Link, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { books, categories, collections, news } from '@/constants/libraryData';
import { useSession } from '@/contexts/SessionContext';

export default function DashboardPage() {
  const { user, logout } = useSession();
  const router = useRouter();
  const [search, setSearch] = useState('');

  const name = useMemo(() => user?.name ?? 'User', [user]);

  const goSearch = () => {
    if (!search.trim()) return;
    router.push(`/dashboard/search?query=${encodeURIComponent(search)}`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }} style={styles.container}>
        <View style={styles.navbar}>
          <View>
            <Text style={styles.navTitle}>Perpustakaan TB</Text>
            <Text style={styles.navSub}>Halo, {name}</Text>
          </View>
          <View style={styles.navActions}>
            <Link href="/dashboard/profile" style={styles.navBtn}>
              Profil
            </Link>
            <Text style={styles.logoutBtn} onPress={logout}>
              Keluar
            </Text>
          </View>
        </View>

        {/* HERO */}
        <View style={styles.hero}>
          <View style={{ flex: 1, gap: 8 }}>
            <Text style={styles.heroLabel}>Selamat datang</Text>
            <Text style={styles.heroTitle}>Eksplorasi Buku Digital</Text>
            <Text style={styles.heroDesc}>
              Cari buku favoritmu dan ajukan peminjaman langsung dari aplikasi ini.
            </Text>
            <View style={styles.searchRow}>
              <TextInput
                placeholder="Cari buku, kategori, atau penulis..."
                placeholderTextColor="#cbd5f5"
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
                onSubmitEditing={goSearch}
              />
              <Text style={styles.searchButton} onPress={goSearch}>
                🔍 Cari
              </Text>
            </View>
          </View>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1526243741027-444d633d7365?auto=format&fit=crop&w=700&q=60',
            }}
            style={styles.heroImg}
            contentFit="cover"
          />
        </View>

        {/* KOLEKSI */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Koleksi Perpustakaan</Text>
          <View style={styles.grid}>
            {categories.map((item) => (
              <View
                key={item.title}
                style={styles.card}
                onTouchEnd={() => router.push(`/dashboard/search?category=${encodeURIComponent(item.title)}`)}>
                <Text style={styles.cardIcon}>{item.icon}</Text>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDesc}>{item.desc}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* BOOKS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buku Populer</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
            {books.slice(0, 10).map((book) => (
              <View key={book.id} style={styles.bookCard}>
                <Image source={{ uri: book.image }} style={styles.bookImage} contentFit="cover" />
                <Text style={styles.bookTitle}>{book.title}</Text>
                <Text style={styles.bookAuthor}>{book.author}</Text>
                <Text style={styles.bookButton} onPress={() => router.push(`/dashboard/book/${book.id}`)}>
                  Lihat Buku
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* NEWS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Berita & Informasi Sekolah</Text>
          <View style={{ gap: 10 }}>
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

        {/* KOLEKSI SEKOLAH DIPINDAH KE DASHBOARD */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Koleksi Sekolah & Madrasah</Text>
          <View style={{ gap: 10 }}>
            {collections.map((item) => (
              <View
                key={item.title}
                style={styles.collectionCard}
                onTouchEnd={() => router.push(`/dashboard/search?collection=${encodeURIComponent(item.title)}`)}>
                <View style={styles.collectionIcon}>
                  <Text style={styles.collectionIconText}>{item.icon ?? '📚'}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.collectionTitle}>{item.title}</Text>
                  <Text style={styles.collectionDesc}>{item.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f3f4f6' },
  container: { flex: 1 },
  navbar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1e3a8a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navTitle: { color: 'white', fontWeight: '800', fontSize: 18 },
  navSub: { color: '#c7d2fe' },
  navActions: { flexDirection: 'row', gap: 10 },
  navBtn: {
    backgroundColor: 'white',
    color: '#1e3a8a',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    fontWeight: '700',
  },
  logoutBtn: {
    backgroundColor: '#0f172a',
    color: 'white',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    fontWeight: '700',
  },
  hero: {
    margin: 16,
    backgroundColor: '#1d4ed8',
    borderRadius: 18,
    padding: 16,
    gap: 12,
    flexDirection: 'row',
  },
  heroLabel: { color: '#bfdbfe', fontWeight: '700', fontSize: 12 },
  heroTitle: { color: 'white', fontWeight: '800', fontSize: 22 },
  heroDesc: { color: '#e0e7ff' },
  searchRow: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
  },
  searchInput: { flex: 1, paddingHorizontal: 12, paddingVertical: 10, color: '#0f172a' },
  searchButton: {
    backgroundColor: '#0f172a',
    color: 'white',
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontWeight: '700',
  },
  heroImg: { width: 120, height: 120, borderRadius: 14 },
  section: { paddingHorizontal: 16, paddingVertical: 10 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1e3a8a',
    marginBottom: 12,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between' },
  card: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#dbeafe',
    gap: 6,
  },
  cardIcon: { fontSize: 26 },
  cardTitle: { fontWeight: '700', color: '#1d4ed8' },
  cardDesc: { color: '#4b5563', fontSize: 13 },
  collectionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  collectionIcon: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#1d4ed8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  collectionIconText: { color: 'white', fontWeight: '800' },
  collectionTitle: { fontWeight: '700', color: '#1d4ed8' },
  collectionDesc: { color: '#4b5563', fontSize: 13 },
  bookCard: {
    width: 160,
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 6,
  },
  bookImage: { width: '100%', height: 140, borderRadius: 10 },
  bookTitle: { fontWeight: '700', color: '#111827' },
  bookAuthor: { color: '#6b7280', fontSize: 12 },
  bookButton: {
    textAlign: 'center',
    backgroundColor: '#1d4ed8',
    color: 'white',
    paddingVertical: 8,
    borderRadius: 10,
    fontWeight: '700',
  },
  newsCard: { backgroundColor: 'white', borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: '#dbeafe' },
  newsImage: { width: '100%', height: 150 },
  newsBody: { padding: 12, gap: 6 },
  newsTitle: { fontWeight: '700', color: '#1d4ed8' },
  newsDate: { color: '#6b7280', fontSize: 12 },
  newsDesc: { color: '#374151', fontSize: 13 },
});

