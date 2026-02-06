import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { filterByCategory, filterByCollection, searchBooks } from '@/constants/libraryData';

export default function SearchPage() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const query = (params.query as string) || '';
  const category = (params.category as string) || '';
  const collection = (params.collection as string) || '';
  const [text, setText] = React.useState(query || category || collection);

  const results = useMemo(() => {
    if (category) return filterByCategory(category);
    if (collection) return filterByCollection(collection);
    return searchBooks(query || '');
  }, [category, collection, query]);

  const onSubmit = () => {
    router.setParams({ query: text, category: undefined, collection: undefined });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.back} onPress={() => router.back()}>
            ← Kembali
          </Text>
          <Text style={styles.title}>Hasil Pencarian</Text>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            placeholder="Cari buku..."
            placeholderTextColor="#9ca3af"
            value={text}
            onChangeText={setText}
            onSubmitEditing={onSubmit}
            style={styles.searchInput}
          />
          <Text style={styles.searchBtn} onPress={onSubmit}>
            Cari
          </Text>
        </View>

        <Text style={styles.resultInfo}>
          Menampilkan hasil untuk: "{category || collection || query || '-'}"
        </Text>

        {results.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>📚</Text>
            <Text style={styles.emptyText}>Tidak ada buku yang cocok.</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {results.map((book) => (
              <View key={book.id} style={styles.card}>
                <View style={styles.imagePlaceholder}>
                  <Text style={{ fontSize: 28 }}>📖</Text>
                </View>
                <Text style={styles.cardTitle}>{book.title}</Text>
                <Text style={styles.cardAuthor}>{book.author}</Text>
                <Text style={styles.cardButton} onPress={() => router.push(`/dashboard/book/${book.id}`)}>
                  Lihat Buku
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f3f4f6' },
  container: { flex: 1, paddingHorizontal: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 16 },
  back: { color: '#1e3a8a', fontWeight: '700' },
  title: { fontSize: 22, fontWeight: '800', color: '#1e3a8a' },
  searchRow: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 12,
  },
  searchInput: { flex: 1, paddingHorizontal: 12, paddingVertical: 10, color: '#0f172a' },
  searchBtn: {
    backgroundColor: '#1d4ed8',
    color: 'white',
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontWeight: '700',
  },
  resultInfo: { color: '#475569', marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 6,
  },
  imagePlaceholder: {
    height: 120,
    borderRadius: 10,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { fontWeight: '700', color: '#111827' },
  cardAuthor: { color: '#6b7280', fontSize: 12 },
  cardButton: {
    marginTop: 4,
    backgroundColor: '#1d4ed8',
    color: 'white',
    textAlign: 'center',
    paddingVertical: 8,
    borderRadius: 10,
    fontWeight: '700',
  },
  emptyBox: {
    marginTop: 30,
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 24,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
    gap: 8,
  },
  emptyIcon: { fontSize: 36 },
  emptyText: { color: '#4b5563', fontWeight: '600' },
});

