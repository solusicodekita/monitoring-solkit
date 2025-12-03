import { useState, useEffect } from 'react'
import ProjectList from './components/ProjectList'
import ProjectDetail from './components/ProjectDetail'
import { getProjects, getProjectTasks } from './services/googleSheets'
import './App.css'

function App() {
  const [projects, setProjects] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadProjects()
  }, [])

  useEffect(() => {
    if (selectedProject) {
      loadProjectTasks(selectedProject)
    }
  }, [selectedProject])

  const loadProjects = async () => {
    try {
      setLoading(true)
      setError(null)
      const projectList = await getProjects()
      setProjects(projectList)
      if (projectList.length === 0) {
        setError('Tidak ada proyek ditemukan. Pastikan spreadsheet memiliki sheet proyek (bukan "Template" atau "Metadata").')
      }
    } catch (err) {
      const errorMessage = err.message || 'Gagal memuat daftar proyek. Pastikan Google Sheets API sudah dikonfigurasi dengan benar.'
      setError(errorMessage)
      console.error('Error loading projects:', err)
    } finally {
      setLoading(false)
    }
  }

  const loadProjectTasks = async (project) => {
    try {
      setLoading(true)
      setError(null)
      const projectTasks = await getProjectTasks(project.sheetName)
      setTasks(projectTasks)
    } catch (err) {
      setError('Gagal memuat task proyek.')
      console.error('Error loading tasks:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleProjectSelect = (project) => {
    setSelectedProject(project)
  }

  const handleBackToList = () => {
    setSelectedProject(null)
    setTasks([])
  }

  if (loading && projects.length === 0) {
    return (
      <div className="app-container">
        <div className="loading">Memuat data...</div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📊 Monitoring Proyek Solkit</h1>
        <p>Dashboard Management Proyek & Task Tim</p>
      </header>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {!selectedProject ? (
        <ProjectList 
          projects={projects} 
          onProjectSelect={handleProjectSelect}
          onRefresh={loadProjects}
        />
      ) : (
        <ProjectDetail 
          project={selectedProject}
          tasks={tasks}
          onBack={handleBackToList}
          onRefresh={() => loadProjectTasks(selectedProject)}
          loading={loading}
        />
      )}
    </div>
  )
}

export default App

