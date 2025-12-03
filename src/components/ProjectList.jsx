import './ProjectList.css'

function ProjectList({ projects, onProjectSelect, onRefresh }) {
  return (
    <div className="project-list-container">
      <div className="project-list-header">
        <h2>Daftar Proyek</h2>
        <button onClick={onRefresh} className="refresh-btn">
          🔄 Refresh
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="empty-state">
          <p>Belum ada proyek yang ditemukan.</p>
          <p className="hint">
            Pastikan Google Sheets sudah dikonfigurasi dan memiliki sheet untuk proyek.
          </p>
        </div>
      ) : (
        <div className="project-grid">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => onProjectSelect(project)}
            >
              <div className="project-icon">📁</div>
              <h3>{project.sheetName}</h3>
              <p className="project-meta">Klik untuk melihat detail</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProjectList

