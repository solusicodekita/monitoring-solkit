import { useState } from 'react'
import TaskTable from './TaskTable'
import ProjectSummary from './ProjectSummary'
import { formatCurrency } from '../services/googleSheets'
import './ProjectDetail.css'

function ProjectDetail({ project, tasks, onBack, onRefresh, loading }) {
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Get unique statuses from tasks
  const statuses = ['all', ...new Set(tasks.map(t => t.status).filter(Boolean))]

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus
    const matchesSearch = !searchTerm || 
      Object.values(task).some(value => 
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
    return matchesStatus && matchesSearch
  })

  // Calculate summary
  const summary = {
    totalTasks: tasks.length,
    totalFeeDiajukan: tasks.reduce((sum, t) => {
      const fee = parseFloat(String(t.feeDiajukan || t.feediajukan || 0).replace(/[^\d.-]/g, '')) || 0
      return sum + fee
    }, 0),
    totalFeeDitawarkan: tasks.reduce((sum, t) => {
      const fee = parseFloat(String(t.feeDitawarkan || t.feeditawarkan || 0).replace(/[^\d.-]/g, '')) || 0
      return sum + fee
    }, 0),
    totalFeeKesepakatan: tasks.reduce((sum, t) => {
      const fee = parseFloat(String(t.feeKesepakatan || t.feekesepakatan || 0).replace(/[^\d.-]/g, '')) || 0
      return sum + fee
    }, 0)
  }

  return (
    <div className="project-detail-container">
      <div className="project-detail-header">
        <button onClick={onBack} className="back-btn">
          ← Kembali ke Daftar Proyek
        </button>
        <div className="header-actions">
          <button onClick={onRefresh} className="refresh-btn" disabled={loading}>
            {loading ? '⏳ Memuat...' : '🔄 Refresh'}
          </button>
        </div>
      </div>

      <div className="project-title">
        <h2>📁 {project.sheetName}</h2>
      </div>

      <ProjectSummary summary={summary} />

      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Cari task..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="status-filter">
          <label>Filter Status:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="status-select"
          >
            {statuses.map(status => (
              <option key={status} value={status}>
                {status === 'all' ? 'Semua Status' : status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <TaskTable tasks={filteredTasks} />
    </div>
  )
}

export default ProjectDetail

