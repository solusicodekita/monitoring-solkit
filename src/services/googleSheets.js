// Service untuk integrasi Google Sheets API
// Catatan: Untuk production, gunakan backend API untuk keamanan API key

const API_KEY = import.meta.env.VITE_GOOGLE_SHEETS_API_KEY
const SPREADSHEET_ID = import.meta.env.VITE_GOOGLE_SHEETS_SPREADSHEET_ID

// Base URL untuk Google Sheets API
const BASE_URL = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}`

// Helper function untuk fetch data dari Google Sheets
async function fetchSheetData(range) {
  if (!API_KEY || !SPREADSHEET_ID) {
    const missing = []
    if (!API_KEY) missing.push('VITE_GOOGLE_SHEETS_API_KEY')
    if (!SPREADSHEET_ID) missing.push('VITE_GOOGLE_SHEETS_SPREADSHEET_ID')
    throw new Error(`Environment variables belum dikonfigurasi: ${missing.join(', ')}. Silakan cek file .env atau environment variables di Vercel.`)
  }

  const url = `${BASE_URL}/values/${range}?key=${API_KEY}`
  const response = await fetch(url)
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    const errorMessage = errorData.error?.message || response.statusText
    throw new Error(`Gagal mengambil data (${response.status}): ${errorMessage}`)
  }
  
  const data = await response.json()
  return data.values || []
}

// Mendapatkan daftar semua proyek (sheet names)
export async function getProjects() {
  try {
    // Cek environment variables
    if (!API_KEY || !SPREADSHEET_ID) {
      const missing = []
      if (!API_KEY) missing.push('VITE_GOOGLE_SHEETS_API_KEY')
      if (!SPREADSHEET_ID) missing.push('VITE_GOOGLE_SHEETS_SPREADSHEET_ID')
      throw new Error(`Environment variables belum dikonfigurasi: ${missing.join(', ')}`)
    }

    // Untuk mendapatkan daftar sheet, kita perlu menggunakan metadata API
    const url = `${BASE_URL}?key=${API_KEY}&fields=sheets.properties`
    console.log('Fetching projects from:', url.replace(API_KEY, 'API_KEY_HIDDEN'))
    
    const response = await fetch(url)
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      const errorMessage = errorData.error?.message || response.statusText
      const statusCode = response.status
      
      console.error('API Error:', {
        status: statusCode,
        message: errorMessage,
        error: errorData.error
      })
      
      // Berikan pesan error yang lebih informatif
      if (statusCode === 403) {
        throw new Error('Akses ditolak. Pastikan API Key valid dan Google Sheets API sudah di-enable. Juga pastikan spreadsheet di-share dengan akses "Anyone with the link can view".')
      } else if (statusCode === 404) {
        throw new Error('Spreadsheet tidak ditemukan. Pastikan Spreadsheet ID benar dan spreadsheet sudah di-share.')
      } else {
        throw new Error(`Gagal mengambil daftar sheet (${statusCode}): ${errorMessage}`)
      }
    }
    
    const data = await response.json()
    
    if (!data.sheets || data.sheets.length === 0) {
      console.warn('Tidak ada sheet ditemukan di spreadsheet')
      return []
    }
    
    // Filter sheet yang bukan template atau metadata
    const projects = data.sheets
      .map(sheet => ({
        id: sheet.properties.sheetId,
        sheetName: sheet.properties.title,
        index: sheet.properties.index
      }))
      .filter(sheet => 
        !sheet.sheetName.toLowerCase().includes('template') &&
        !sheet.sheetName.toLowerCase().includes('metadata')
      )
    
    console.log(`Ditemukan ${projects.length} proyek dari ${data.sheets.length} sheet`)
    return projects
  } catch (error) {
    console.error('Error getting projects:', error)
    // Jangan return empty array, throw error agar bisa ditampilkan ke user
    throw error
  }
}

// Mendapatkan task dari sebuah proyek (sheet)
export async function getProjectTasks(sheetName) {
  try {
    // Range: A1:Z1000 (sesuaikan dengan kebutuhan)
    const range = `${sheetName}!A1:Z1000`
    const rows = await fetchSheetData(range)
    
    if (rows.length === 0) {
      return []
    }
    
    // Baris pertama adalah header
    const headers = rows[0].map(h => h.toLowerCase().trim())
    
    // Mapping header ke field yang diinginkan
    const headerMap = {
      'task': 'task',
      'tugas': 'task',
      'deskripsi': 'description',
      'status': 'status',
      'fee yang diajukan': 'feeDiajukan',
      'fee diajukan': 'feeDiajukan',
      'fee yang ditawarkan': 'feeDitawarkan',
      'fee ditawarkan': 'feeDitawarkan',
      'fee kesepakatan': 'feeKesepakatan',
      'fee': 'feeKesepakatan',
      'tanggal': 'tanggal',
      'deadline': 'deadline',
      'assignee': 'assignee',
      'penanggung jawab': 'assignee'
    }
    
    // Convert rows ke objects
    const tasks = rows.slice(1)
      .filter(row => row.some(cell => cell && cell.trim() !== '')) // Filter empty rows
      .map(row => {
        const task = {}
        headers.forEach((header, index) => {
          const field = headerMap[header] || header.replace(/\s+/g, '')
          task[field] = row[index] || ''
        })
        return task
      })
    
    return tasks
  } catch (error) {
    console.error('Error getting project tasks:', error)
    throw error
  }
}

// Format currency untuk fee
export function formatCurrency(amount) {
  if (!amount || amount === '') return 'Rp 0'
  const num = typeof amount === 'string' 
    ? parseFloat(amount.replace(/[^\d.-]/g, '')) 
    : amount
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(num)
}

