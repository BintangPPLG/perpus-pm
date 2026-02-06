import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useSession } from '@/contexts/SessionContext';

export default function ProfilePage() {
  const router = useRouter();
  const { user, updateUser, updateAccount, deleteAccount, logout } = useSession();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [password, setPassword] = useState('');

  const handleSave = () => {
    if (!user) return;
    if (!name.trim() || !email.trim()) {
      Alert.alert('Error', 'Nama dan email wajib diisi');
      return;
    }
    if (user.role !== 'user') {
      updateUser({ name });
      Alert.alert('Berhasil', 'Nama berhasil disimpan');
      return;
    }
    const ok = updateAccount({ name, email, password: password.trim() ? password : undefined });
    if (ok) {
      Alert.alert('Berhasil', 'Akun berhasil diperbarui');
    } else {
      Alert.alert('Error', 'Gagal memperbarui akun');
    }
  };

  const handleDelete = () => {
    if (!user) return;
    if (user.role !== 'user') {
      Alert.alert('Error', 'Akun bawaan tidak dapat dihapus');
      return;
    }
    Alert.alert('Konfirmasi', 'Apakah Anda yakin ingin menghapus akun ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => {
          const ok = deleteAccount();
          if (ok) {
            Alert.alert('Berhasil', 'Akun berhasil dihapus');
            router.replace('/');
          } else {
            Alert.alert('Error', 'Gagal menghapus akun');
          }
        },
      },
    ]);
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.centerBox}>
          <Text style={styles.emptyText}>Silakan login terlebih dahulu.</Text>
          <Text style={styles.primaryBtn} onPress={() => router.replace('/login')}>
            Pergi ke Login
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
        <Text style={styles.back} onPress={() => router.back()}>
          ← Kembali
        </Text>
        <Text style={styles.title}>Profil Saya</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Nama Lengkap</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} />

          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} value={email} onChangeText={setEmail} editable={user.role === 'user'} />

          <Text style={styles.label}>Role</Text>
          <Text style={styles.readonly}>{user.role}</Text>

          <Text style={styles.primaryBtn} onPress={handleSave}>
            Simpan Perubahan
          </Text>
          <Text style={styles.label}>Password Baru (opsional)</Text>
          <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry editable={user.role === 'user'} />

          <Text style={styles.dangerBtn} onPress={handleDelete}>
            Hapus Akun
          </Text>
          <Text style={styles.dangerBtn} onPress={() => { logout(); router.replace('/'); }}>
            Keluar
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f3f4f6' },
  container: { flex: 1, padding: 16 },
  back: { color: '#1e3a8a', fontWeight: '700', marginBottom: 8 },
  title: { fontSize: 24, fontWeight: '800', color: '#1e3a8a', marginBottom: 12 },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 10,
  },
  label: { fontWeight: '700', color: '#1e3a8a' },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    color: '#111827',
  },
  readonly: {
    padding: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    color: '#0f172a',
  },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    color: 'white',
    paddingVertical: 12,
    borderRadius: 12,
    textAlign: 'center',
    fontWeight: '800',
    marginTop: 6,
  },
  dangerBtn: {
    backgroundColor: '#ef4444',
    color: 'white',
    paddingVertical: 12,
    borderRadius: 12,
    textAlign: 'center',
    fontWeight: '800',
  },
  centerBox: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 20 },
  emptyText: { color: '#374151', fontWeight: '700' },
});











