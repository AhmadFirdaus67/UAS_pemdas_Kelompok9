# Sistem Manajemen Parkir Kampus

**Kelompok 9** — Kelas T1-E  
Program Studi Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya (2026)

## Deskripsi Singkat Proyek

**Sistem Manajemen Parkir Kampus** adalah aplikasi kasir dan pencatatan parkir berbasis terminal (*console*) yang dibangun menggunakan **TypeScript**. Aplikasi ini dirancang untuk mengelola banyak transaksi parkir secara berulang dalam satu sesi kerja menggunakan penyimpanan berbasis *array of object*, mencakup pencatatan transaksi baru (*Create*), penampilan daftar dan struk detail transaksi (*Read*), pembaruan data (*Update*), penghapusan data dengan konfirmasi (*Delete*), serta pencarian dan penyaringan transaksi (*Search*).

## Daftar Fitur Utama

1. **Menu Utama & Validasi Berlapis:** Navigasi interaktif berbasis perulangan (`1–6`) dengan pemeriksaan format angka, rentang pilihan, dan teks kosong agar program tidak berhenti mendadak saat terjadi kesalahan input.
2. **Tambah Transaksi (`Create`):** Pencatatan transaksi parkir baru dengan pembuatan ID otomatis berurutan (`PRK-001`, dst.), pengecekan anti-duplikasi plat nomor, perhitungan tarif bertingkat (Motor, Mobil, Truk), batas tarif maksimal harian Rp 40.000, akumulasi diskon (hari, member, metode pembayaran, durasi), serta pembulatan ke bawah kelipatan Rp 500.
3. **Lihat Transaksi (`Read`):** Menampilkan seluruh riwayat transaksi dalam format tabel sejajar lengkap dengan rekap **Total Pendapatan** dan **Proyeksi Pendapatan 7 Hari**, serta sub-fitur pencarian struk detail berdasarkan ID transaksi.
4. **Ubah Transaksi (`Update`):** Pembaruan atribut transaksi secara selektif berdasarkan ID (tekan `Enter` untuk melewati kolom yang tidak diubah) disertai validasi ulang dan kalkulasi ulang tarif otomatis.
5. **Hapus Transaksi (`Delete`):** Penghapusan data transaksi berdasarkan ID dengan pratinjau detail transaksi dan konfirmasi keamanan (`y/n`).
6. **Cari Transaksi (`Search`):** Pencarian kata kunci (*case-insensitive* berdasarkan ID, plat nomor, atau jenis kendaraan) yang dikombinasikan dengan filter kategori kendaraan dan status keanggotaan (*Member*/*Non-Member*), lengkap dengan perhitungan total dan rata-rata tarif hasil pencarian.

## Cara Instalasi dan Menjalankan Program

### Prasyarat
* **Node.js** (versi 18 atau lebih baru) dan **npm** sudah terpasang di perangkat.

### Langkah-Langkah
1. **Clone repositori ini:**
   ```bash
   git clone [https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9.git](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9.git)
   cd UAS_pemdas_Kelompok9
   ```
2. **Instal dependensi proyek:**
   ```bash
   npm install
   ```
3. **Jalankan aplikasi:**
   ```bash
   npx ts-node src/index.ts
   ```

## Daftar Anggota & Kontribusi Tim

| No. | Nama & NIM | Akun GitHub | Fitur / Bagian yang Dikerjakan | Tautan Pull Request Utama |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Angga Ardian Putra**<br>NIM: `263140707111007` | [@anggaardian21](https://github.com/anggaardian21) | Penyusunan `README.md` awal, fitur kendaraan keluar & perhitungan tarif otomatis (*Update*), fitur hapus data kendaraan (*Delete*), serta penyusunan Bab II laporan (Flowchart). | [#4](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/4), [#11](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/11), [#16](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/16), [#21](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/21), [#25](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/25) |
| 2 | **Ahmad Firdaus Dhaifullah**<br>NIM: `263140707111010` | [@AhmadFirdaus67](https://github.com/AhmadFirdaus67) | Setup repository GitHub & konfigurasi awal TypeScript, perancangan struktur data kendaraan & tarif, menu utama, fitur input kendaraan masuk (*Create*), serta penyusunan Bab I laporan. | [#5](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/5), [#10](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/10), [#14](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/14), [#20](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/20), [#24](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/24) |
| 3 | **Satrio Kinantan T. K.**<br>NIM: `263140707111015` | [@satrioktk](https://github.com/satrioktk) | Pembuatan folder `docs/` & draf proposal, fitur tampilkan daftar kendaraan & pencarian plat nomor (*Read & Search*), rekapitulasi pendapatan & validasi input, serta penyusunan Bab III laporan. | [#6](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/6), [#12](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/12), [#18](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/18), [#22](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/22), [#26](https://github.com/AhmadFirdaus67/UAS_pemdas_Kelompok9/pull/26) |

## Screenshot Hasil Program

### 1. Menu Utama & Tambah Transaksi (Create)
<img width="593" height="1043" alt="Menu utama   Create" src="https://github.com/user-attachments/assets/b02ac1b2-20df-4931-9926-39a7b2214e33" />


### 2. Daftar Transaksi & Proyeksi Pendapatan (Read)
<img width="692" height="507" alt="Read" src="https://github.com/user-attachments/assets/69841e03-4c39-4429-9a89-3ee71f5302cf" />


### 3. Pencarian & Filter Transaksi (Search)
<img width="856" height="991" alt="Search" src="https://github.com/user-attachments/assets/6700638d-6cd2-4022-aa1c-f7ba1efe79fd" />
