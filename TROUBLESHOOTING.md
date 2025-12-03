# 🔧 Troubleshooting Guide

## Masalah: Halaman Putih / Tidak Ada Data

### 1. Cek Environment Variables

#### Untuk Development (Localhost):

1. **Pastikan file `.env` ada di root project** dengan format:
```env
VITE_GOOGLE_SHEETS_API_KEY=your_api_key_here
VITE_GOOGLE_SHEETS_SPREADSHEET_ID=your_spreadsheet_id_here
```

2. **Restart development server** setelah membuat/mengubah file `.env`:
```bash
# Stop server (Ctrl+C)
npm run dev
```

3. **Cek di browser console** apakah environment variables ter-load:
   - Buka DevTools (F12)
   - Lihat di Console apakah ada error tentang environment variables

#### Untuk Production (Vercel):

1. **Buka Vercel Dashboard** → Project → Settings → Environment Variables

2. **Tambahkan environment variables**:
   - `VITE_GOOGLE_SHEETS_API_KEY` = API Key Anda
   - `VITE_GOOGLE_SHEETS_SPREADSHEET_ID` = Spreadsheet ID Anda

3. **Redeploy** setelah menambahkan environment variables:
   - Settings → Deployments → Klik "..." pada deployment terbaru → Redeploy

### 2. Cek Google Sheets API Key

1. **Buka [Google Cloud Console](https://console.cloud.google.com/)**
2. **Pilih project** yang benar
3. **Enable Google Sheets API**:
   - APIs & Services → Library
   - Cari "Google Sheets API"
   - Klik "Enable"
4. **Cek API Key**:
   - APIs & Services → Credentials
   - Pastikan API Key aktif
   - Klik API Key untuk melihat detail

### 3. Cek Spreadsheet ID

1. **Buka Google Sheets** Anda
2. **Copy Spreadsheet ID** dari URL:
   ```
   https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
   ```
3. **Pastikan ID benar** (tanpa spasi atau karakter tambahan)

### 4. Cek Sharing Settings Spreadsheet

**PENTING**: Spreadsheet harus di-share dengan akses yang benar!

1. **Buka Google Sheets** Anda
2. **Klik tombol "Share"** (kanan atas)
3. **Pilih "Change to anyone with the link"**
4. **Set permission ke "Viewer"** (minimal)
5. **Klik "Done"**

**Atau** jika menggunakan API Key dengan domain restrictions:
- Pastikan domain `vercel.app` dan `localhost` diizinkan di API Key restrictions

### 5. Cek Struktur Spreadsheet

1. **Pastikan ada sheet proyek** (bukan hanya "Template")
2. **Nama sheet** tidak boleh mengandung kata "template" atau "metadata" (akan diabaikan)
3. **Header harus ada** di baris pertama setiap sheet proyek

### 6. Cek Browser Console untuk Error Detail

1. **Buka DevTools** (F12)
2. **Tab Console** - lihat error message
3. **Tab Network** - cek request ke Google Sheets API:
   - Apakah request berhasil (status 200)?
   - Atau ada error (403, 404, dll)?

## Error Messages Umum

### "Environment variables belum dikonfigurasi"
- **Solusi**: Tambahkan environment variables di `.env` (local) atau Vercel (production)

### "Akses ditolak (403)"
- **Solusi**: 
  - Pastikan Google Sheets API sudah di-enable
  - Pastikan API Key valid
  - Pastikan spreadsheet di-share dengan "Anyone with the link can view"
  - Cek API Key restrictions di Google Cloud Console

### "Spreadsheet tidak ditemukan (404)"
- **Solusi**: 
  - Pastikan Spreadsheet ID benar
  - Pastikan spreadsheet belum dihapus
  - Pastikan Anda memiliki akses ke spreadsheet

### "Tidak ada proyek ditemukan"
- **Solusi**: 
  - Pastikan ada sheet proyek (bukan hanya "Template")
  - Nama sheet tidak mengandung "template" atau "metadata"
  - Pastikan sheet memiliki data

## Testing Checklist

- [ ] File `.env` ada dan berisi API_KEY dan SPREADSHEET_ID
- [ ] Development server di-restart setelah membuat `.env`
- [ ] Google Sheets API sudah di-enable di Google Cloud Console
- [ ] API Key valid dan aktif
- [ ] Spreadsheet ID benar (dari URL)
- [ ] Spreadsheet di-share dengan "Anyone with the link can view"
- [ ] Ada sheet proyek (bukan hanya Template)
- [ ] Sheet proyek memiliki header di baris pertama
- [ ] Environment variables sudah di-set di Vercel (untuk production)
- [ ] Sudah redeploy di Vercel setelah set environment variables

## Debug Mode

Untuk melihat informasi lebih detail, buka browser console (F12) dan lihat:
- Log "Fetching projects from: ..."
- Log "Ditemukan X proyek dari Y sheet"
- Error messages yang lebih detail

## Masih Bermasalah?

1. **Cek Network tab** di DevTools untuk melihat request/response dari Google Sheets API
2. **Copy error message lengkap** dari console
3. **Cek Google Cloud Console** → APIs & Services → Dashboard untuk melihat API usage dan errors

