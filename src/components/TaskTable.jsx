import { formatCurrency } from '../services/googleSheets'
import './TaskTable.css'

function TaskTable({ tasks }) {
  const getStatusClass = (status) => {
    if (!status) return 'status-default'
    const statusLower = status.toLowerCase()
    if (statusLower.includes('selesai') || statusLower.includes('done') || statusLower.includes('complete')) {
      return 'status-completed'
    }
    if (statusLower.includes('progress') || statusLower.includes('on going') || statusLower.includes('sedang')) {
      return 'status-progress'
    }
    if (statusLower.includes('pending') || statusLower.includes('menunggu') || statusLower.includes('waiting')) {
      return 'status-pending'
    }
    if (statusLower.includes('cancel') || statusLower.includes('batal')) {
      return 'status-cancelled'
    }
    return 'status-default'
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-tasks">
        <p>Tidak ada task yang ditemukan.</p>
      </div>
    )
  }

  return (
    <div className="task-table-container">
      <div className="table-wrapper">
        <table className="task-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Task / Tugas</th>
              <th>Deskripsi</th>
              <th>Status</th>
              <th>Fee Diajukan</th>
              <th>Fee Ditawarkan</th>
              <th>Fee Kesepakatan</th>
              <th>Tanggal</th>
              <th>Assignee</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td className="task-name">
                  {task.task || task.tugas || '-'}
                </td>
                <td className="task-description">
                  {task.description || task.deskripsi || '-'}
                </td>
                <td>
                  <span className={`status-badge ${getStatusClass(task.status)}`}>
                    {task.status || '-'}
                  </span>
                </td>
                <td className="fee-cell">
                  {formatCurrency(task.feeDiajukan || task.feediajukan || 0)}
                </td>
                <td className="fee-cell">
                  {formatCurrency(task.feeDitawarkan || task.feeditawarkan || 0)}
                </td>
                <td className="fee-cell fee-agreed">
                  {formatCurrency(task.feeKesepakatan || task.feekesepakatan || 0)}
                </td>
                <td>{task.tanggal || task.deadline || '-'}</td>
                <td>{task.assignee || task.penanggungjawab || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TaskTable

