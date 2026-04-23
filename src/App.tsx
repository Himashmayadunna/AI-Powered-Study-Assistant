import { useState } from 'react'
import Sidebar from './components/sidebar'
import Dashboard from './pages/dashboard'
import './App.css'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-shell">
      <div
        className={`backdrop ${sidebarOpen ? 'is-visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Dashboard onMenuClick={() => setSidebarOpen(true)} />
    </div>
  )
}

export default App
