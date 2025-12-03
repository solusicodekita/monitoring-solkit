# 📊 Monitoring Proyek Solkit

Aplikasi web untuk monitoring dan management proyek-proyek tim Solkit menggunakan React.js, Vercel, dan Google Sheets.

## ✨ Fitur

- 📋 Dashboard monitoring semua proyek
- 📁 Satu proyek per sheet di Google Sheets
- 💰 Tracking fee: Fee yang Diajukan, Fee yang Ditawarkan, Fee Kesepakatan
- 📊 Summary per proyek dengan total fee
- 🔍 Pencarian dan filter task berdasarkan status
- 🎨 UI modern dan responsive
- ⚡ Real-time data dari Google Sheets

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ dan npm/yarn
- Akun Google Cloud dengan Google Sheets API enabled
- Google Sheets spreadsheet yang sudah disiapkan

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Google Sheets API

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih project yang sudah ada
3. Enable **Google Sheets API**
4. Buat **API Key**:
   - Pergi ke "Credentials"
   - Klik "Create Credentials" → "API Key"
   - Copy API Key yang dihasilkan
5. (Opsional) Batasi API Key untuk hanya Google Sheets API

### 3. Setup Google Sheets

1. Buat Google Sheets baru atau gunakan yang sudah ada
2. Copy **Spreadsheet ID** dari URL:
   ```
   https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
   ```
3. Buat sheet untuk setiap proyek (lihat `template-spreadsheet.md` untuk format)
4. Pastikan sheet pertama memiliki header sesuai template

### 4. Konfigurasi Environment Variables

Buat file `.env` di root project:

```env
VITE_GOOGLE_SHEETS_API_KEY=your_api_key_here
VITE_GOOGLE_SHEETS_SPREADSHEET_ID=your_spreadsheet_id_here
```

### 5. Jalankan Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

### 6. Build untuk Production

```bash
npm run build
```

## 📦 Deploy ke Vercel

### Method 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login ke Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Set Environment Variables di Vercel Dashboard:
   - `VITE_GOOGLE_SHEETS_API_KEY`
   - `VITE_GOOGLE_SHEETS_SPREADSHEET_ID`

### Method 2: Deploy via GitHub

1. Push code ke GitHub repository
2. Import project di [Vercel Dashboard](https://vercel.com/dashboard)
3. Set Environment Variables
4. Deploy

## 📝 Format Spreadsheet

Lihat file `template-spreadsheet.md` untuk detail format spreadsheet yang diperlukan.

### Header yang Didukung:

- **Task / Tugas** - Nama task
- **Deskripsi** - Detail task
- **Status** - Status task (Pending, On Progress, Selesai, dll)
- **Fee yang Diajukan / Fee Diajukan** - Fee yang diajukan
- **Fee yang Ditawarkan / Fee Ditawarkan** - Fee yang ditawarkan
- **Fee Kesepakatan / Fee** - Fee kesepakatan
- **Tanggal / Deadline** - Tanggal task
- **Assignee / Penanggung Jawab** - Penanggung jawab

## 🎨 Fitur UI

- **Dashboard Proyek**: Tampilan grid semua proyek
- **Detail Proyek**: 
  - Summary card dengan total task dan fee
  - Tabel task dengan semua informasi
  - Filter berdasarkan status
  - Pencarian task
- **Status Badge**: Warna otomatis berdasarkan status
- **Currency Format**: Format Rupiah otomatis untuk fee

## 🔒 Keamanan

⚠️ **Penting**: Untuk production, disarankan menggunakan backend API untuk menyembunyikan API Key. API Key yang diletakkan di frontend bisa dilihat oleh semua user.

### Rekomendasi untuk Production:

1. Buat backend API (Node.js/Express) yang menghandle request ke Google Sheets
2. Simpan API Key di backend
3. Frontend hanya memanggil backend API
4. Atau gunakan Google OAuth untuk autentikasi user

## 📁 Struktur Project

```
monitoring-solkit/
├── src/
│   ├── components/
│   │   ├── ProjectList.jsx       # Daftar proyek
│   │   ├── ProjectDetail.jsx    # Detail proyek
│   │   ├── ProjectSummary.jsx   # Summary card
│   │   └── TaskTable.jsx        # Tabel task
│   ├── services/
│   │   └── googleSheets.js      # Service Google Sheets API
│   ├── App.jsx                   # Main app component
│   ├── App.css
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── public/
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

## 🛠️ Tech Stack

- **React 18** - UI Framework
- **Vite** - Build tool
- **Google Sheets API** - Data source
- **Vercel** - Hosting & Deployment
- **Axios** - HTTP client (untuk future enhancement)

## 📄 License

MIT

## 👥 Kontributor

Tim Solkit

---

**Note**: Pastikan Google Sheets sudah di-share dengan akses "Anyone with the link can view" atau set API Key dengan domain restrictions yang sesuai.

