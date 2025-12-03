import { formatCurrency } from '../services/googleSheets'
import './ProjectSummary.css'

function ProjectSummary({ summary }) {
  return (
    <div className="summary-container">
      <div className="summary-card">
        <div className="summary-icon">📋</div>
        <div className="summary-content">
          <div className="summary-label">Total Task</div>
          <div className="summary-value">{summary.totalTasks}</div>
        </div>
      </div>

      <div className="summary-card fee-diajukan">
        <div className="summary-icon">💰</div>
        <div className="summary-content">
          <div className="summary-label">Fee yang Diajukan</div>
          <div className="summary-value">
            {formatCurrency(summary.totalFeeDiajukan)}
          </div>
        </div>
      </div>

      <div className="summary-card fee-ditawarkan">
        <div className="summary-icon">💵</div>
        <div className="summary-content">
          <div className="summary-label">Fee yang Ditawarkan</div>
          <div className="summary-value">
            {formatCurrency(summary.totalFeeDitawarkan)}
          </div>
        </div>
      </div>

      <div className="summary-card fee-kesepakatan">
        <div className="summary-icon">✅</div>
        <div className="summary-content">
          <div className="summary-label">Fee Kesepakatan</div>
          <div className="summary-value highlight">
            {formatCurrency(summary.totalFeeKesepakatan)}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectSummary

