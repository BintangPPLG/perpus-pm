import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useSession } from '@/contexts/SessionContext';
import { useRouter } from 'expo-router';

type Teacher = { id: string; name: string; email: string };
type SimpleBook = { id: string; title: string; author: string; category?: string };
type EditingUser = { email: string; newEmail: string; newPassword: string } | null;

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, allUsers, kickUser, logout, editUser, deleteUser } = useSession();
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [books, setBooks] = useState<SimpleBook[]>([]);
  const [teacherName, setTeacherName] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [bookAuthor, setBookAuthor] = useState('');
  const [bookCategory, setBookCategory] = useState('');
  const [editingUser, setEditingUser] = useState<EditingUser>(null);

  const handleAddTeacher = () => {
    if (!teacherName.trim() || !teacherEmail.trim()) return;
    setTeachers((prev) => [...prev, { id: `${Date.now()}`, name: teacherName, email: teacherEmail }]);
    setTeacherName('');
    setTeacherEmail('');
  };

  const handleAddBook = () => {
    if (!bookTitle.trim() || !bookAuthor.trim()) return;
    setBooks((prev) => [...prev, { id: `${Date.now()}`, title: bookTitle, author: bookAuthor, category: bookCategory }]);
    setBookTitle('');
    setBookAuthor('');
    setBookCategory('');
  };

  const handleEditUser = (email: string) => {
    const userToEdit = allUsers.find((u) => u.email === email);
    if (userToEdit) {
      setEditingUser({ email, newEmail: userToEdit.email, newPassword: userToEdit.password });
    }
  };

  const handleSaveEdit = () => {
    if (!editingUser || !editingUser.newEmail.trim() || !editingUser.newPassword.trim()) return;
    const success = editUser(editingUser.email, editingUser.newEmail, editingUser.newPassword);
    if (success) {
      Alert.alert('Berhasil', 'User berhasil diedit');
      setEditingUser(null);
    } else {
      Alert.alert('Error', 'Gagal mengedit user');
    }
  };

  const handleDeleteUser = (email: string) => {
    Alert.alert(
      'Konfirmasi',
      'Apakah Anda yakin ingin menghapus user ini?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => {
            const success = deleteUser(email);
            if (success) {
              Alert.alert('Berhasil', 'User berhasil dihapus');
            } else {
              Alert.alert('Error', 'Gagal menghapus user');
            }
          },
        },
      ],
    );
  };

  const registeredUsers = allUsers.filter((u) => !['admin@perpus.id', 'guru@perpus.id'].includes(u.email));

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 28 }}>
        <Text style={styles.title}>Dashboard Admin</Text>
        <Text style={styles.subtitle}>Halo, {user?.name ?? 'Admin'}</Text>
        <Text style={styles.link} onPress={() => router.push('/')}>
          ← Kembali ke Landing
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Tambah Guru</Text>
          <View style={styles.row}>
            <TextInput
              placeholder="Nama guru"
              placeholderTextColor="#9ca3af"
              style={styles.input}
              value={teacherName}
              onChangeText={setTeacherName}
            />
            <TextInput
              placeholder="Email guru"
              placeholderTextColor="#9ca3af"
              style={styles.input}
              value={teacherEmail}
              onChangeText={setTeacherEmail}
            />
            <Text style={styles.primaryBtn} onPress={handleAddTeacher}>
              Simpan Guru
            </Text>
          </View>
          <View style={styles.list}>
            {teachers.length === 0 ? (
              <Text style={styles.muted}>Belum ada data guru.</Text>
            ) : (
              teachers.map((t) => (
                <View key={t.id} style={styles.listItem}>
                  <Text style={styles.bold}>{t.name}</Text>
                  <Text style={styles.muted}>{t.email}</Text>
                </View>
              ))
            )}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Tambah Buku Sederhana</Text>
          <View style={styles.row}>
            <TextInput
              placeholder="Judul buku"
              placeholderTextColor="#9ca3af"
              style={styles.input}
              value={bookTitle}
              onChangeText={setBookTitle}
            />
            <TextInput
              placeholder="Penulis"
              placeholderTextColor="#9ca3af"
              style={styles.input}
              value={bookAuthor}
              onChangeText={setBookAuthor}
            />
            <TextInput
              placeholder="Kategori (opsional)"
              placeholderTextColor="#9ca3af"
              style={styles.input}
              value={bookCategory}
              onChangeText={setBookCategory}
            />
            <Text style={styles.primaryBtn} onPress={handleAddBook}>
              Simpan Buku
            </Text>
          </View>
          <View style={styles.list}>
            {books.length === 0 ? (
              <Text style={styles.muted}>Belum ada buku tambahan.</Text>
            ) : (
              books.map((b) => (
                <View key={b.id} style={styles.listItem}>
                  <Text style={styles.bold}>{b.title}</Text>
                  <Text style={styles.muted}>
                    {b.author} {b.category ? `• ${b.category}` : ''}
                  </Text>
                </View>
              ))
            )}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Kelola User Terdaftar</Text>
          {editingUser ? (
            <View style={styles.row}>
              <TextInput
                placeholder="Email baru"
                placeholderTextColor="#9ca3af"
                style={styles.input}
                value={editingUser.newEmail}
                onChangeText={(text) => setEditingUser({ ...editingUser, newEmail: text })}
              />
              <TextInput
                placeholder="Password baru"
                placeholderTextColor="#9ca3af"
                style={styles.input}
                value={editingUser.newPassword}
                onChangeText={(text) => setEditingUser({ ...editingUser, newPassword: text })}
                secureTextEntry
              />
              <Text style={styles.primaryBtn} onPress={handleSaveEdit}>
                Simpan
              </Text>
              <Text style={styles.dangerBtn} onPress={() => setEditingUser(null)}>
                Batal
              </Text>
            </View>
          ) : (
            <View style={styles.list}>
              {registeredUsers.length === 0 ? (
                <Text style={styles.muted}>Belum ada user terdaftar.</Text>
              ) : (
                registeredUsers.map((u) => (
                  <View key={u.email} style={styles.listItem}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.bold}>{u.name}</Text>
                      <Text style={styles.muted}>{u.email} • {u.role}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', gap: 8 }}>
                      <Text style={[styles.primaryBtn, { paddingVertical: 6, paddingHorizontal: 12, fontSize: 12 }]} onPress={() => handleEditUser(u.email)}>
                        Edit
                      </Text>
                      <Text style={[styles.dangerBtn, { paddingVertical: 6, paddingHorizontal: 12, fontSize: 12 }]} onPress={() => handleDeleteUser(u.email)}>
                        Hapus
                      </Text>
                    </View>
                  </View>
                ))
              )}
            </View>
          )}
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
  row: { gap: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 10,
    color: '#0f172a',
  },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    color: 'white',
    textAlign: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    fontWeight: '700',
  },
  list: { gap: 8 },
  listItem: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    backgroundColor: '#f8fafc',
  },
  muted: { color: '#6b7280' },
  bold: { fontWeight: '700', color: '#111827' },
  dangerBtn: {
    backgroundColor: '#ef4444',
    color: 'white',
    paddingVertical: 12,
    borderRadius: 12,
    textAlign: 'center',
    fontWeight: '800',
    marginTop: 16,
  },
});

