// Service untuk integrasi Google Sheets API
// Catatan: Untuk production, gunakan backend API untuk keamanan API key

const API_KEY = import.meta.env.VITE_GOOGLE_SHEETS_API_KEY
const SPREADSHEET_ID = import.meta.env.VITE_GOOGLE_SHEETS_SPREADSHEET_ID

// Base URL untuk Google Sheets API
const BASE_URL = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}`

// Helper function untuk fetch data dari Google Sheets
async function fetchSheetData(range) {
  if (!API_KEY || !SPREADSHEET_ID) {
    throw new Error('Google Sheets API Key atau Spreadsheet ID belum dikonfigurasi. Silakan cek file .env')
  }

  const url = `${BASE_URL}/values/${range}?key=${API_KEY}`
  const response = await fetch(url)
  
  if (!response.ok) {
    throw new Error(`Gagal mengambil data: ${response.statusText}`)
  }
  
  const data = await response.json()
  return data.values || []
}

// Mendapatkan daftar semua proyek (sheet names)
export async function getProjects() {
  try {
    // Untuk mendapatkan daftar sheet, kita perlu menggunakan metadata API
    // Atau kita bisa menggunakan sheet pertama sebagai daftar proyek
    const url = `${BASE_URL}?key=${API_KEY}&fields=sheets.properties`
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`Gagal mengambil daftar sheet: ${response.statusText}`)
    }
    
    const data = await response.json()
    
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
    
    return projects
  } catch (error) {
    console.error('Error getting projects:', error)
    // Fallback: return empty array atau mock data untuk development
    return []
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

