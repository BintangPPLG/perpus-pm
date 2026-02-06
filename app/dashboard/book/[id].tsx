import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { getBookById } from '@/constants/libraryData';
import { Loan, useLoans } from '@/contexts/LoanContext';
import { useSession } from '@/contexts/SessionContext';

export default function BookDetailPage() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { user } = useSession();
  const { loans, requestLoan, setSchedule, markReturned, refreshLateStatus } = useLoans();
  const id = Number(params.id);
  const book = getBookById(id);
  const [startAt, setStartAt] = useState('');
  const [dueAt, setDueAt] = useState('');

  const myLoan: Loan | undefined = useMemo(() => {
    if (!user) return undefined;
    return loans.find((l) => l.userEmail === user.email && l.bookId === id);
  }, [loans, user, id]);

  const statusLabel = useMemo(() => {
    const status = myLoan?.status;
    if (!status) return 'Belum meminjam';
    if (status === 'pending') return 'Menunggu persetujuan guru';
    if (status === 'approved') return 'Disetujui, atur jadwal peminjaman';
    if (status === 'scheduled') return 'Jadwal tersimpan, siap dipinjam';
    if (status === 'active') return 'Sedang dipinjam';
    if (status === 'returned') return 'Selesai tepat waktu';
    if (status === 'late') return 'Terlambat pengembalian';
    if (status === 'rejected') return 'Ditolak';
    return status;
  }, [myLoan]);

  const statusColor = useMemo(() => {
    const status = myLoan?.status;
    if (status === 'returned') return '#22c55e';
    if (status === 'active' || status === 'scheduled' || status === 'approved') return '#f59e0b';
    if (status === 'late' || status === 'rejected') return '#ef4444';
    if (status === 'pending') return '#3b82f6';
    return '#6b7280';
  }, [myLoan]);

  if (!book) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.centerBox}>
          <Text style={styles.emptyIcon}>📚</Text>
          <Text style={styles.emptyText}>Buku tidak ditemukan.</Text>
          <Text style={styles.primaryBtn} onPress={() => router.back()}>
            Kembali
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} style={styles.container}>
        <Text style={styles.back} onPress={() => router.back()}>
          ← Kembali ke Dashboard
        </Text>

        <View style={styles.header}>
          <View style={{ flex: 1, gap: 8 }}>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>Penulis: {book.author}</Text>
            <Text style={styles.meta}>Tahun: {book.year ?? 2024}</Text>
            <Text style={styles.meta}>Rating: {book.rating?.toFixed(1) ?? '4.5'}</Text>
            <View style={styles.status}>
              <View style={[styles.dot, { backgroundColor: statusColor }]} />
              <Text style={styles.statusText}>{statusLabel}</Text>
            </View>
            {myLoan?.fine ? <Text style={[styles.meta, { color: '#ef4444' }]}>Denda: Rp{myLoan.fine}</Text> : null}
            {myLoan?.note ? <Text style={styles.meta}>Catatan: {myLoan.note}</Text> : null}
            <View style={styles.actionRow}>
              {!myLoan && user && (
                <Text style={styles.primaryBtn} onPress={() => requestLoan(user, book.id)}>
                  Ajukan Peminjaman
                </Text>
              )}
              {myLoan && (myLoan.status === 'approved' || myLoan.status === 'scheduled') && (
                <View style={{ gap: 6, width: '100%' }}>
                  <TextInput
                    placeholder="Mulai (yyyy-mm-dd hh:mm)"
                    placeholderTextColor="#9ca3af"
                    value={startAt}
                    onChangeText={setStartAt}
                    style={styles.input}
                  />
                  <TextInput
                    placeholder="Jatuh tempo (yyyy-mm-dd hh:mm)"
                    placeholderTextColor="#9ca3af"
                    value={dueAt}
                    onChangeText={setDueAt}
                    style={styles.input}
                  />
                  <Text style={styles.primaryBtn} onPress={() => startAt && dueAt && setSchedule(myLoan.id, startAt, dueAt)}>
                    Simpan Jadwal & Pinjam
                  </Text>
                </View>
              )}
              {myLoan && (myLoan.status === 'scheduled' || myLoan.status === 'active') && (
                <Text style={styles.secondaryBtn} onPress={() => markReturned(myLoan.id)}>
                  Selesai & Kembalikan Buku
                </Text>
              )}
              <Text style={styles.secondaryBtn} onPress={() => router.push('/dashboard/history')}>
                Lihat Riwayat
              </Text>
            </View>
          </View>
          <Image source={{ uri: book.image }} style={styles.cover} contentFit="cover" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sinopsis</Text>
          <Text style={styles.cardText}>{book.synopsis}</Text>
        </View>

        {myLoan?.dueAt ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Jadwal Peminjaman</Text>
            <Text style={styles.cardText}>Mulai: {new Date(myLoan.startAt ?? '').toLocaleString()}</Text>
            <Text style={styles.cardText}>Jatuh tempo: {new Date(myLoan.dueAt).toLocaleString()}</Text>
            <Text style={[styles.cardText, { color: '#ef4444' }]} onPress={refreshLateStatus}>
              Periksa status keterlambatan
            </Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f3f4f6' },
  container: { flex: 1, padding: 16 },
  back: { color: '#1e3a8a', fontWeight: '700', marginBottom: 12 },
  header: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  title: { fontSize: 22, fontWeight: '800', color: '#111827' },
  author: { color: '#4b5563', fontWeight: '600' },
  meta: { color: '#6b7280' },
  status: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusText: { color: '#0f172a', fontWeight: '600' },
  dot: { width: 10, height: 10, borderRadius: 10, backgroundColor: '#fbbf24' },
  actionRow: { flexDirection: 'row', gap: 10, marginTop: 8 },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    color: 'white',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    fontWeight: '700',
  },
  secondaryBtn: {
    backgroundColor: '#e5e7eb',
    color: '#111827',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    fontWeight: '700',
  },
  cover: { width: 130, height: 180, borderRadius: 12 },
  card: {
    marginTop: 16,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardTitle: { fontWeight: '800', color: '#1e3a8a', marginBottom: 8, fontSize: 16 },
  cardText: { color: '#374151', lineHeight: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#0f172a',
  },
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 20,
  },
  emptyIcon: { fontSize: 40 },
  emptyText: { color: '#4b5563', fontWeight: '700' },
});

