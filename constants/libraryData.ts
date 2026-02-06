export type NewsItem = {
  title: string;
  date: string;
  desc: string;
  image: string;
};

export type CollectionItem = {
  title: string;
  desc: string;
  icon?: string;
};

export type CategoryItem = {
  title: string;
  desc: string;
  icon: string;
};

export type BookItem = {
  id: number;
  title: string;
  author: string;
  image: string;
  synopsis?: string;
  year?: number;
  rating?: number;
  category?: string;
  collection?: string;
};

export const news: NewsItem[] = [
  {
    title: 'Perpustakaan TB Tambah Koleksi Digital Baru',
    date: '21 November 2025',
    desc: 'Lebih dari 120 buku digital baru ditambahkan untuk mendukung pembelajaran siswa.',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=60',
  },
  {
    title: 'Lomba Literasi Tingkat Nasional',
    date: '18 November 2025',
    desc: 'Siswa Taruna Bhakti berhasil meraih prestasi dalam lomba literasi tingkat nasional.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=60',
  },
  {
    title: 'Pembaruan Sistem Perpustakaan',
    date: '10 November 2025',
    desc: 'Sistem perpustakaan kini memiliki tampilan baru untuk mempermudah pencarian buku.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=60',
  },
];

export const categories: CategoryItem[] = [
  { title: 'Buku Umum', desc: 'Buku bacaan umum untuk seluruh siswa', icon: '📘' },
  { title: 'Pelajaran', desc: 'Materi pelajaran SD–SMK lengkap', icon: '📚' },
  { title: 'Majalah', desc: 'Majalah bermanfaat untuk menambah wawasan', icon: '📰' },
  { title: 'Komik Edukasi', desc: 'Belajar sambil hiburan dengan komik edukatif', icon: '📖' },
];

export const collections: CollectionItem[] = [
  { title: 'SD / MI', desc: 'Koleksi buku pelajaran dan bacaan SD/MI', icon: 'SD' },
  { title: 'SMP / MTs', desc: 'Koleksi digital untuk jenjang SMP/MTs', icon: 'SMP' },
  { title: 'SMA / SMK / MA', desc: 'Koleksi lengkap untuk SMA/SMK/MA', icon: 'SMA' },
  { title: 'SLB', desc: 'Koleksi pendidikan khusus SLB', icon: 'SLB' },
  { title: 'PAUD', desc: 'Koleksi edukasi usia dini (PAUD)', icon: 'PA' },
];

const baseImages = [
  'https://images.unsplash.com/photo-1528209392026-4a78249dc9f9?auto=format&fit=crop&w=600&q=60',
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=60',
  'https://images.unsplash.com/photo-1471109880861-75cec67f8b68?auto=format&fit=crop&w=600&q=60',
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=60',
];

export const books: BookItem[] = Array.from({ length: 24 }).map((_, i) => {
  const id = i + 1;
  const category = categories[i % categories.length].title;
  const collection = collections[i % collections.length].title;
  return {
    id,
    title: `Buku #${id}`,
    author: ['Ayu Lestari', 'Raihan Putra', 'Dimas Ardi', 'Rani'][i % 4],
    image: baseImages[i % baseImages.length],
    synopsis:
      'Sinopsis singkat buku sebagai contoh tampilan. Konten lengkap akan ditambahkan ketika data tersedia.',
    year: 2024 - (i % 4),
    rating: 4 + ((i % 3) * 0.3),
    category,
    collection,
  };
});

export function getBookById(id: number) {
  return books.find((b) => b.id === id) ?? null;
}

export function searchBooks(keyword: string) {
  const q = keyword.toLowerCase();
  return books.filter((b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q));
}

export function filterByCategory(category: string) {
  return books.filter((b) => b.category?.toLowerCase() === category.toLowerCase());
}

export function filterByCollection(collection: string) {
  return books.filter((b) => b.collection?.toLowerCase() === collection.toLowerCase());
}

