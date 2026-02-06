import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useSession } from '@/contexts/SessionContext';

export default function RegisterPage() {
  const router = useRouter();
  const { registerUser } = useSession();
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    if (!nama || !email || !password) {
      setError('Semua field wajib diisi!');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const success = registerUser(nama.trim(), email.trim(), password);
      if (!success) {
        setError('Email sudah terdaftar. Silakan gunakan email lain atau login.');
        setLoading(false);
        return;
      }
      setError('');
      router.replace('/login');
    }, 400);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Link href="/" style={styles.backLink}>
            ← Kembali ke halaman utama
          </Link>

          <Text style={styles.title}>Daftar Akun</Text>
          <Text style={styles.subtitle}>Silakan isi data Anda untuk membuat akun baru.</Text>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <View style={styles.field}>
            <Text style={styles.label}>Nama Lengkap</Text>
            <TextInput
              placeholder="Masukkan nama lengkap"
              placeholderTextColor="#9ca3af"
              value={nama}
              onChangeText={setNama}
              style={styles.input}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              placeholder="Masukkan email"
              placeholderTextColor="#9ca3af"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              placeholder="Masukkan password"
              placeholderTextColor="#9ca3af"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              style={styles.input}
            />
          </View>

          <Text style={styles.button} onPress={handleRegister}>
            {loading ? 'Memproses...' : 'Daftar Akun'}
          </Text>

          <Text style={styles.footerText}>
            Sudah punya akun?{' '}
            <Link href="/login" style={styles.footerLink}>
              Masuk
            </Link>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#eff6ff' },
  container: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  card: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#dbeafe',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
  },
  backLink: { color: '#2563eb', marginBottom: 10 },
  title: { fontSize: 26, fontWeight: '800', color: '#1e3a8a' },
  subtitle: { color: '#475569', marginBottom: 18 },
  error: {
    backgroundColor: '#fee2e2',
    color: '#b91c1c',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fecdd3',
    marginBottom: 12,
  },
  field: { marginBottom: 12 },
  label: { fontWeight: '700', color: '#1e3a8a', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#111827',
  },
  button: {
    marginTop: 8,
    backgroundColor: '#1d4ed8',
    color: 'white',
    textAlign: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    fontWeight: '700',
  },
  footerText: { textAlign: 'center', marginTop: 14, color: '#475569' },
  footerLink: { color: '#1d4ed8', fontWeight: '700' },
});

