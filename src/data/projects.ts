import type { ImageMetadata } from 'astro';

import erp1 from '../assets/portfolio/erp-cinnamon-1.png';
import erp2 from '../assets/portfolio/erp-cinnamon-2.png';
import erp3 from '../assets/portfolio/erp-cinnamon-3.png';
import erp4 from '../assets/portfolio/erp-cinnamon-4.png';

import lms1 from '../assets/portfolio/lms-1.png';
import lms2 from '../assets/portfolio/lms-2-student.png';
import lms3 from '../assets/portfolio/lms-3-exam.png';
import lms4 from '../assets/portfolio/lms-4-admin.png';

import pesona1 from '../assets/portfolio/pesona-kebaikan-1.png';
import pesona2 from '../assets/portfolio/pesona-kebaikan-2.png';
import pesona3 from '../assets/portfolio/pesona-kebaikan-3-admin.png';

import smartchili1 from '../assets/portfolio/smartchili-1.png';
import smartchili2 from '../assets/portfolio/smartchili-2.png';

import helmet1 from '../assets/portfolio/helmet-detection-1.png';
import helmet2 from '../assets/portfolio/helmet-detection-2.png';

import textsum1 from '../assets/portfolio/text-summarization-1.png';
import textsum2 from '../assets/portfolio/text-summarization-2.png';

export type GalleryItem = { src: ImageMetadata; caption: string };

export type Project = {
  id: string;
  title: string;
  category: 'web' | 'ml';
  year: string;
  description: string;
  tech: string[];
  cover: ImageMetadata;
  gallery: GalleryItem[];
};

export const projects: Project[] = [
  {
    id: 'erp-cinnamon',
    title: 'ERP Cinnamon',
    category: 'web',
    year: '2025',
    description:
      'Sistem ERP untuk PT Aurora Mitra Perkasa: modul POS, pencatatan produksi, arus kas, penggajian, dan operasional bisnis.',
    tech: ['Next.js', 'Prisma', 'PostgreSQL'],
    cover: erp1,
    gallery: [
      { src: erp1, caption: 'Dashboard utama dengan ringkasan operasi.' },
      { src: erp2, caption: 'Ruang kendali admin dengan navigasi sidebar lengkap.' },
      { src: erp3, caption: 'Modul pembelian dengan form input dan live preview invoice PDF.' },
      { src: erp4, caption: 'Overview kas & saldo: pemasukan, pengeluaran, dan saldo bersih.' },
    ],
  },
  {
    id: 'lms-prakarsa',
    title: 'LMS Prakarsa Group',
    category: 'web',
    year: '2025',
    description:
      'Platform LMS dengan fitur pembelian kelas, manajemen kelas, ujian online, rapor, dan sertifikat.',
    tech: ['Next.js', 'Prisma', 'PostgreSQL'],
    cover: lms1,
    gallery: [
      { src: lms1, caption: 'Landing & katalog kelas LMS Prakarsa.' },
      { src: lms2, caption: 'Halaman daftar modul siswa dengan progress tracking per modul.' },
      { src: lms3, caption: 'Fitur ujian online dengan soal pilihan ganda, timer, dan navigasi nomor soal.' },
      { src: lms4, caption: 'Dashboard admin: statistik pengguna, pendapatan, dan kelas berlangsung.' },
    ],
  },
  {
    id: 'pesona-kebaikan',
    title: 'Pesona Kebaikan',
    category: 'web',
    year: '2025',
    description:
      'Aplikasi crowdfunding / galang dana online dengan integrasi pembayaran Midtrans.',
    tech: ['Next.js', 'Prisma', 'Midtrans'],
    cover: pesona1,
    gallery: [
      { src: pesona1, caption: 'Beranda platform crowdfunding Pesona Kebaikan.' },
      { src: pesona2, caption: 'Halaman detail campaign fundraiser dengan informasi penggalangan dana.' },
      { src: pesona3, caption: 'Admin panel: verifikasi campaign, review dokumen, manajemen transaksi donasi.' },
    ],
  },
  {
    id: 'smartchili',
    title: 'SmartChili',
    category: 'ml',
    year: '2026',
    description:
      'Sistem deteksi penyakit tanaman cabai berbasis computer vision terintegrasi IoT ESP32.',
    tech: ['YOLO', 'Laravel', 'ESP32'],
    cover: smartchili1,
    gallery: [
      { src: smartchili1, caption: 'Dashboard monitoring tanaman cabai real-time.' },
      { src: smartchili2, caption: 'Halaman riwayat: grafik data sensor dengan filter tanggal.' },
    ],
  },
  {
    id: 'helmet-detection',
    title: 'Helmet Detection',
    category: 'ml',
    year: '2025',
    description:
      'Aplikasi deteksi penggunaan helm berbasis object detection untuk monitoring keselamatan.',
    tech: ['YOLO', 'Streamlit'],
    cover: helmet1,
    gallery: [
      { src: helmet1, caption: 'Antarmuka Streamlit untuk upload dan deteksi.' },
      { src: helmet2, caption: 'Hasil deteksi objek: bounding box untuk helm, kepala, dan kendaraan.' },
    ],
  },
  {
    id: 'text-summarization',
    title: 'Text Summarization',
    category: 'ml',
    year: '2023',
    description:
      'Aplikasi peringkasan teks otomatis menggunakan metode TextRank untuk menghasilkan ringkasan.',
    tech: ['TextRank', 'Streamlit'],
    cover: textsum1,
    gallery: [
      { src: textsum1, caption: 'Form input teks & panel hasil ringkasan.' },
      { src: textsum2, caption: 'Input teks panjang dan hasil ringkasan otomatis oleh algoritma TextRank.' },
    ],
  },
];
