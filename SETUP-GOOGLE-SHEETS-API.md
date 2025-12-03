# 🔐 Setup Google Sheets API - Panduan Lengkap

## Error: "Akses ditolak (403)"

Jika Anda melihat error ini, ikuti langkah-langkah berikut:

## Langkah 1: Enable Google Sheets API

1. **Buka [Google Cloud Console](https://console.cloud.google.com/)**
2. **Pilih atau buat project baru**
3. **Enable Google Sheets API**:
   - Klik menu ☰ (hamburger) → **APIs & Services** → **Library**
   - Cari **"Google Sheets API"**
   - Klik pada hasil pencarian
   - Klik tombol **"Enable"**
   - Tunggu hingga status berubah menjadi "API enabled"

## Langkah 2: Buat API Key

1. **Buka Credentials**:
   - Klik menu ☰ → **APIs & Services** → **Credentials**
2. **Create Credentials**:
   - Klik **"+ CREATE CREDENTIALS"** di bagian atas
   - Pilih **"API Key"**
3. **Copy API Key**:
   - API Key akan muncul di popup
   - **COPY** dan simpan dengan aman
   - Klik **"Close"**

## Langkah 3: Konfigurasi API Key (Opsional tapi Disarankan)

1. **Klik pada API Key yang baru dibuat** untuk mengedit
2. **Application restrictions** (opsional):
   - Pilih **"HTTP referrers (web sites)"**
   - Tambahkan referrers:
     - `http://localhost:3000/*`
     - `https://*.vercel.app/*`
     - `https://monitoring-solkit.vercel.app/*`
3. **API restrictions**:
   - Pilih **"Restrict key"**
   - Pilih **"Google Sheets API"** saja
   - Klik **"Save"**

## Langkah 4: Dapatkan Spreadsheet ID

1. **Buka Google Sheets** Anda
2. **Copy Spreadsheet ID** dari URL:
   ```
   https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
   ```
   Contoh: Jika URL adalah:
   ```
   https://docs.google.com/spreadsheets/d/1abc123xyz789/edit
   ```
   Maka Spreadsheet ID adalah: `1abc123xyz789`

## Langkah 5: Share Spreadsheet

**PENTING**: Ini adalah langkah kritis!

1. **Buka Google Sheets** Anda
2. **Klik tombol "Share"** (kanan atas, hijau)
3. **Klik "Change to anyone with the link"**
4. **Set permission ke "Viewer"** (minimal)
5. **Klik "Done"**

**Atau** jika Anda tidak ingin membuat spreadsheet public:

1. **Buat Service Account** di Google Cloud Console:
   - APIs & Services → Credentials
   - Create Credentials → Service Account
   - Buat service account baru
   - Download JSON key file
2. **Share spreadsheet dengan Service Account email**:
   - Copy email service account (format: `xxx@xxx.iam.gserviceaccount.com`)
   - Share spreadsheet dengan email tersebut sebagai Viewer

## Langkah 6: Setup Environment Variables

### Untuk Development (Localhost):

1. **Buat file `.env`** di root project:
```env
VITE_GOOGLE_SHEETS_API_KEY=AIzaSy...your_api_key_here
VITE_GOOGLE_SHEETS_SPREADSHEET_ID=1abc123xyz789
```

2. **Restart development server**:
```bash
# Stop server (Ctrl+C)
npm run dev
```

### Untuk Production (Vercel):

1. **Buka Vercel Dashboard**:
   - https://vercel.com/dashboard
   - Pilih project **monitoring-solkit**

2. **Settings → Environment Variables**:
   - Klik **"Add New"**
   - Name: `VITE_GOOGLE_SHEETS_API_KEY`
   - Value: API Key Anda
   - Environment: Pilih **Production**, **Preview**, dan **Development**
   - Klik **"Save"**

   - Klik **"Add New"** lagi
   - Name: `VITE_GOOGLE_SHEETS_SPREADSHEET_ID`
   - Value: Spreadsheet ID Anda
   - Environment: Pilih **Production**, **Preview**, dan **Development**
   - Klik **"Save"**

3. **Redeploy**:
   - Settings → Deployments
   - Klik **"..."** pada deployment terbaru
   - Pilih **"Redeploy"**
   - Tunggu hingga deployment selesai

## Langkah 7: Verifikasi Setup

1. **Cek di browser console** (F12):
   - Tidak ada error 403
   - Log "Fetching projects from: ..."
   - Log "Ditemukan X proyek dari Y sheet"

2. **Cek Network tab**:
   - Request ke `sheets.googleapis.com` harus return status 200
   - Response harus berisi data sheets

## Troubleshooting

### Masih Error 403?

1. **Cek API Key aktif**:
   - Google Cloud Console → Credentials
   - Pastikan API Key tidak di-restrict terlalu ketat

2. **Cek Google Sheets API enabled**:
   - Google Cloud Console → APIs & Services → Library
   - Pastikan "Google Sheets API" status "Enabled"

3. **Cek Spreadsheet sharing**:
   - Pastikan spreadsheet di-share dengan "Anyone with the link can view"
   - Atau share dengan Service Account email

4. **Cek API Key restrictions**:
   - Jika menggunakan HTTP referrers, pastikan domain benar
   - Untuk development, tambahkan `http://localhost:3000/*`
   - Untuk production, tambahkan `https://*.vercel.app/*`

### Error 404?

- Pastikan Spreadsheet ID benar
- Pastikan spreadsheet belum dihapus
- Pastikan Anda memiliki akses ke spreadsheet

### Tidak Ada Proyek Ditemukan?

- Pastikan ada sheet proyek (bukan hanya "Template")
- Nama sheet tidak mengandung "template" atau "metadata"
- Sheet memiliki header di baris pertama

## Checklist Final

- [ ] Google Sheets API sudah di-enable
- [ ] API Key sudah dibuat dan aktif
- [ ] Spreadsheet ID sudah benar
- [ ] Spreadsheet di-share dengan "Anyone with the link can view"
- [ ] File `.env` sudah dibuat (untuk localhost)
- [ ] Environment variables sudah di-set di Vercel (untuk production)
- [ ] Development server sudah di-restart (setelah buat `.env`)
- [ ] Vercel sudah di-redeploy (setelah set environment variables)

## Catatan Keamanan

⚠️ **Penting**: API Key di frontend bisa dilihat oleh semua user. Untuk production yang lebih aman:

1. **Gunakan backend API** untuk menyembunyikan API Key
2. **Atau gunakan Service Account** dengan OAuth
3. **Atau restrict API Key** dengan domain restrictions

Untuk saat ini, menggunakan API Key dengan domain restrictions sudah cukup aman untuk penggunaan internal tim.

