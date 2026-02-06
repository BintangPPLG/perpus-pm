import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useLoans } from '@/contexts/LoanContext';
import { useSession } from '@/contexts/SessionContext';
import { useRouter } from 'expo-router';

export default function TeacherDashboardPage() {
  const router = useRouter();
  const { user, logout } = useSession();
  const { loans, approveLoan, rejectLoan, markReturned, applyFine, refreshLateStatus } = useLoans();
  const [fineAmount, setFineAmount] = useState('5000');

  const pending = useMemo(() => loans.filter((l) => l.status === 'pending'), [loans]);
  const active = useMemo(
    () => loans.filter((l) => l.status === 'approved' || l.status === 'scheduled' || l.status === 'active'),
    [loans],
  );
  const late = useMemo(() => loans.filter((l) => l.status === 'late'), [loans]);
  const returned = useMemo(() => loans.filter((l) => l.status === 'returned'), [loans]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
        <Text style={styles.title}>Dashboard Guru</Text>
        <Text style={styles.subtitle}>Halo, {user?.name ?? 'Guru'}</Text>
        <Text style={styles.link} onPress={() => (window.location.href = '/')}>
          ← Kembali ke Landing
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Permintaan Peminjaman</Text>
          {pending.length === 0 ? <Text style={styles.muted}>Belum ada permintaan.</Text> : null}
          {pending.map((loan) => (
            <View key={loan.id} style={styles.loanItem}>
              <View>
                <Text style={styles.bold}>{loan.bookTitle}</Text>
                <Text style={styles.muted}>Diminta oleh {loan.userName}</Text>
                <Text style={styles.muted}>Diajukan: {new Date(loan.createdAt).toLocaleString()}</Text>
              </View>
              <View style={styles.actions}>
                <Text style={styles.approveBtn} onPress={() => approveLoan(loan.id)}>
                  Approve
                </Text>
                <Text style={styles.rejectBtn} onPress={() => rejectLoan(loan.id)}>
                  Tolak
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sedang Dipinjam / Dijadwalkan</Text>
          <Text style={styles.smallLink} onPress={refreshLateStatus}>
            Perbarui status keterlambatan
          </Text>
          {active.length === 0 ? <Text style={styles.muted}>Belum ada data.</Text> : null}
          {active.map((loan) => (
            <View key={loan.id} style={styles.loanItem}>
              <View style={{ flex: 1 }}>
                <Text style={styles.bold}>{loan.bookTitle}</Text>
                <Text style={styles.muted}>Siswa: {loan.userName}</Text>
                {loan.startAt ? (
                  <Text style={styles.muted}>Mulai: {new Date(loan.startAt).toLocaleString()}</Text>
                ) : (
                  <Text style={styles.muted}>Belum diatur jadwal</Text>
                )}
                {loan.dueAt ? (
                  <Text style={styles.muted}>Jatuh tempo: {new Date(loan.dueAt).toLocaleString()}</Text>
                ) : null}
              </View>
              <View style={styles.actions}>
                <Text style={styles.approveBtn} onPress={() => markReturned(loan.id)}>
                  Tandai Kembali
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Terlambat</Text>
          {late.length === 0 ? <Text style={styles.muted}>Tidak ada yang terlambat.</Text> : null}
          {late.map((loan) => (
            <View key={loan.id} style={styles.loanItem}>
              <View style={{ flex: 1 }}>
                <Text style={styles.bold}>{loan.bookTitle}</Text>
                <Text style={styles.muted}>Siswa: {loan.userName}</Text>
                <Text style={[styles.muted, { color: '#ef4444' }]}>
                  Jatuh tempo: {loan.dueAt ? new Date(loan.dueAt).toLocaleString() : '-'}
                </Text>
                {loan.fine ? <Text style={[styles.muted, { color: '#ef4444' }]}>Denda: Rp{loan.fine}</Text> : null}
              </View>
              <View style={styles.actionsColumn}>
                <TextInput
                  placeholder="Denda"
                  placeholderTextColor="#9ca3af"
                  keyboardType="numeric"
                  value={fineAmount}
                  onChangeText={setFineAmount}
                  style={styles.input}
                />
                <Text
                  style={styles.approveBtn}
                  onPress={() => applyFine(loan.id, Number(fineAmount || '0'), 'Denda keterlambatan')}>
                  Terapkan Denda
                </Text>
                <Text style={styles.rejectBtn} onPress={() => markReturned(loan.id)}>
                  Tandai Sudah Kembali
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Riwayat Kembali</Text>
          {returned.length === 0 ? <Text style={styles.muted}>Belum ada.</Text> : null}
          {returned.map((loan) => (
            <View key={loan.id} style={styles.loanItem}>
              <View>
                <Text style={styles.bold}>{loan.bookTitle}</Text>
                <Text style={styles.muted}>Siswa: {loan.userName}</Text>
                <Text style={styles.muted}>
                  Dikembalikan: {loan.returnedAt ? new Date(loan.returnedAt).toLocaleString() : '-'}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f3f4f6' },
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: '800', color: '#1e3a8a' },
  subtitle: { color: '#475569', marginBottom: 12 },
  link: { color: '#2563eb', marginBottom: 8 },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginTop: 12,
    gap: 10,
  },
  cardTitle: { fontWeight: '800', color: '#1e3a8a', fontSize: 16 },
  smallLink: { color: '#2563eb', marginBottom: 6 },
  loanItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    gap: 10,
  },
  bold: { fontWeight: '700', color: '#111827' },
  muted: { color: '#6b7280', fontSize: 12 },
  actions: { flexDirection: 'row', gap: 8 },
  actionsColumn: { flexDirection: 'column', gap: 6, width: 130 },
  approveBtn: {
    backgroundColor: '#16a34a',
    color: 'white',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    fontWeight: '700',
    textAlign: 'center',
  },
  rejectBtn: {
    backgroundColor: '#ef4444',
    color: 'white',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    fontWeight: '700',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: '#0f172a',
  },
});

