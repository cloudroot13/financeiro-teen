// src/components/sections/Dashboard.tsx
import { useState } from 'react'
import Sidebar from '../Sidebar'
import Header from '../Header'
import MainContent from '../MainContent'
import '../../css/Dashboard.css'

interface DashboardProps {
  onLogout?: () => void; // ⬅️ Nova prop opcional
}

const Dashboard = ({ onLogout }: DashboardProps) => {
  const [activeSection, setActiveSection] = useState('receitas')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="dashboard">
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isOpen={sidebarOpen}
        onLogout={onLogout} // ⬅️ Passe a prop para o Sidebar
      />

      <div className={`main-content ${sidebarOpen ? '' : 'expanded'}`}>
        <Header
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
          activeSection={activeSection}
          onOpenProfile={() => setActiveSection('perfil')}  // ⬅ abre a seção Perfil
          onLogout={onLogout} // ⬅️ Passe também para o Header
        />

        <MainContent activeSection={activeSection} />
      </div>
    </div>
  )
}

export default Dashboard