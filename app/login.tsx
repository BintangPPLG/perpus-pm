import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useSession } from '@/contexts/SessionContext';

export default function LoginPage() {
  const router = useRouter();
  const { loginWithAuth } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showError, setShowError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      setShowError('Email dan password wajib diisi!');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const ok = loginWithAuth(email, password);
      if (!ok) {
        setShowError('Email atau password salah. Cek data.json untuk akun admin/guru.');
        setLoading(false);
        return;
      }
      setShowError('');
      const lower = email.toLowerCase();
      if (lower.includes('admin')) {
        router.replace('/dashboard/admin');
      } else if (lower.includes('guru') || lower.includes('teacher')) {
        router.replace('/dashboard/teacher');
      } else {
        router.replace('/dashboard');
      }
    }, 400);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Link href="/" style={styles.backLink}>
            ← Kembali ke halaman utama
          </Link>

          <Text style={styles.title}>Masuk</Text>
          <Text style={styles.subtitle}>Silahkan masuk untuk melanjutkan.</Text>

          {showError ? <Text style={styles.error}>{showError}</Text> : null}

          <View style={styles.field}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              placeholder="Masukkan email anda"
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

          <Text style={styles.button} onPress={handleLogin}>
            {loading ? 'Memproses...' : 'Masuk'}
          </Text>

          <Text style={styles.footerText}>
            Belum punya akun?{' '}
            <Link href="/register" style={styles.footerLink}>
              Daftar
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

