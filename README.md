0# Canteen Cashier Console Application

Aplikasi kasir kantin berbasis terminal (*console*) menggunakan TypeScript untuk mengelola data menu makanan dan minuman dengan operasi CRUD (*Create, Read, Update, Delete*) dan *Search*.

## Identitas Kelompok
- **Kelas / Kelompok**: T1A / Kelompok-04
- **Mata Kuliah**: Pemrograman Dasar
- **Dosen Pengampu**: Salnan Ratih Asriningtias, ST., MT.

## Cara Instalasi dan Menjalankan Program
1. Clone repositori ini ke komputer lokal:
   ```bash
   git clone [https://github.com/FadhelNaiemSuper/UAS-Pemdas.git](https://github.com/FadhelNaiemSuper/UAS-Pemdas.git)
   cd UAS-Pemdas
   ```
2. Instal seluruh dependensi yang dibutuhkan:
   ```bash
   npm install
   ```
3. Jalankan aplikasi melalui terminal:
   ```bash
   npx ts-node src/index.ts
   ```

## Daftar Fitur Utama
- **Main Menu**: Navigasi menu interaktif yang berulang hingga pengguna memilih keluar, dilengkapi penanganan input tidak valid.
- **Create**: Menambahkan data menu kantin baru dengan pembuatan ID unik dan validasi input (tidak kosong, angka valid, tidak negatif).
- **Read**: Menampilkan seluruh daftar menu dalam format rapi serta menampilkan detail satu menu berdasarkan ID.
- **Update**: Mengubah data menu berdasarkan ID dengan menampilkan nilai lama dan opsi melewati kolom yang tidak ingin diubah.
- **Delete**: Menghapus data menu berdasarkan ID dengan konfirmasi `Y/N`.
- **Search**: Mencari menu berdasarkan kata kunci (*case-insensitive*) yang dipadukan dengan filter tambahan (kategori atau batas harga).

## Team Member Contribution (Synced with Chapter 3.2)

| Name & NIM | GitHub Account | Features / Code Sections Worked On | Main Pull Request Link |
| :--- | :--- | :--- | :--- |
| **Fadhel Naiem Azziqri**<br>NIM: `263140700111011` | [@FadhelNaiemSuper](https://github.com/FadhelNaiemSuper) | Repository setup, `MenuItem` data structure, `while` + `switch-case` Main Menu loop, `createMenuItem()` with defensive validation & `generateNextId()`, `readAllMenuItems()`, `updateMenuItemById()`, `deleteMenuItemById()`, and `searchMenuItems()` (case-insensitive keyword + category filter + result count); documented Chapters 1–3 & Screenshots 1–6. | [PR #1](https://github.com/FadhelNaiemSuper/UAS-Pemdas/pull/1), [PR #6](https://github.com/FadhelNaiemSuper/UAS-Pemdas/pull/6) |
| **Valen Abiyyu Robiansyah**<br>NIM: `263140700111033` | [@Ilukato](https://github.com/Ilukato) | Reviewed PRs, verified Read/Update/Search edge cases and validation guards, and updated `README.md` documentation. | [Repo PRs](https://github.com/FadhelNaiemSuper/UAS-Pemdas/pulls) |
| **Firdaus Ivan Maulana**<br>NIM: `263140700111005` | [@ivanyourbea](https://github.com/ivanyourbea) | Reviewed PRs, tested Delete confirmation (`y/n`) & Search filter flows, and synced `README.md` progress status. | [Repo PRs](https://github.com/FadhelNaiemSuper/UAS-Pemdas/pulls) | 

|- Progress 2: Flowchart & Chapter II description completed by Valen (@Ilukato)

|- Progress 2: Typed function stubs verified by Firdaus (@ivanyourbea)
