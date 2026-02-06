import { Link, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Loan, useLoans } from '@/contexts/LoanContext';
import { useSession } from '@/contexts/SessionContext';

export default function HistoryPage() {
  const router = useRouter();
  const { user } = useSession();
  const { loans } = useLoans();

  const userLoans = useMemo<Loan[]>(() => {
    if (!user) return loans;
    return loans.filter((l) => l.userEmail === user.email);
  }, [loans, user]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.header}>
          <Text style={styles.back} onPress={() => router.back()}>
            ← Kembali ke Dashboard
          </Text>
          <Text style={styles.title}>Riwayat Peminjaman</Text>
        </View>

        <View style={styles.table}>
          <View style={styles.rowHeader}>
            <Text style={[styles.cell, styles.cellWide, styles.headText]}>Buku</Text>
            <Text style={[styles.cell, styles.headText]}>Tanggal</Text>
            <Text style={[styles.cell, styles.headText]}>Status</Text>
          </View>
          {userLoans.length === 0 ? (
            <View style={styles.row}>
              <Text style={[styles.cell, styles.cellWide]}>Belum ada riwayat</Text>
            </View>
          ) : (
            userLoans.map((loan) => (
              <View key={loan.id} style={styles.row}>
                <Text style={[styles.cell, styles.cellWide]}>
                  {loan.bookTitle}
                  {loan.fine ? ` • Denda Rp${loan.fine}` : ''}
                </Text>
                <Text style={styles.cell}>{new Date(loan.createdAt).toLocaleString()}</Text>
                <View style={[styles.cell, styles.statusBadge(loan.status)]}>
                  <Text style={styles.statusText}>{loan.status}</Text>
                </View>
              </View>
            ))
          )}
        </View>

        <Link href="/dashboard/index" style={styles.primaryBtn}>
          Kembali ke Dashboard
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f3f4f6' },
  container: { flex: 1, padding: 16 },
  header: { gap: 6, marginBottom: 12 },
  back: { color: '#1e3a8a', fontWeight: '700' },
  title: { fontSize: 22, fontWeight: '800', color: '#1e3a8a' },
  table: { backgroundColor: 'white', borderRadius: 14, borderWidth: 1, borderColor: '#e5e7eb' },
  rowHeader: {
    flexDirection: 'row',
    backgroundColor: '#eff6ff',
    borderBottomWidth: 1,
    borderColor: '#e5e7eb',
  },
  row: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#e5e7eb' },
  cell: { flex: 1, padding: 12, color: '#111827' },
  cellWide: { flex: 1.4 },
  headText: { fontWeight: '700', color: '#1e3a8a' },
  primaryBtn: {
    marginTop: 16,
    backgroundColor: '#1d4ed8',
    color: 'white',
    textAlign: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    fontWeight: '800',
  },
  statusBadge: (status: Loan['status']) => ({
    backgroundColor:
      status === 'returned'
        ? '#dcfce7'
        : status === 'pending' || status === 'approved' || status === 'scheduled'
          ? '#fef9c3'
          : status === 'late'
            ? '#fee2e2'
            : '#e5e7eb',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 8,
  }),
  statusText: { textTransform: 'capitalize', color: '#111827' },
});

