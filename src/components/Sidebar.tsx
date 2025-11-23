import '../css/Sidebar.css'

interface SidebarProps {
  activeSection: string
  setActiveSection: (section: string) => void
  isOpen: boolean
  onLogout?: () => void
}

const Sidebar = ({ activeSection, setActiveSection, isOpen, onLogout }: SidebarProps) => {
  const menuItems = [
    { id: 'receitas', label: 'Receitas', icon: '💰' },
    { id: 'despesas', label: 'Despesas', icon: '💸' },
    { id: 'investimentos', label: 'Investimentos', icon: '📈' },
    { id: 'metas', label: 'Metas', icon: '🎯' },
    { id: 'relatorios', label: 'Relatórios', icon: '📊' },
    { id: 'historico', label: 'Histórico', icon: '🕒' },
    { id: 'tendencias', label: 'Tendências', icon: '📉' },
    { id: 'categorias', label: 'Categorias', icon: '📂' },
    { id: 'cursos', label: 'Cursos', icon: '🎓' } // ⬅️ NOVO ITEM
  ]

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="sidebar-logo-icon">₿</span>
          {isOpen && <h2>Finanças+</h2>}
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => setActiveSection(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {isOpen && <span className="nav-label">{item.label}</span>}
          </button>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">JS</div>
          {isOpen && (
            <div className="user-info">
              <span className="user-name">João Silva</span>
              <span className="user-email">joao@email.com</span>
            </div>
          )}
        </div>
        
        {onLogout && (
          <button 
            className="logout-btn"
            onClick={onLogout}
          >
            <span className="logout-icon">🚪</span>
            {isOpen && <span className="logout-label">Sair</span>}
          </button>
        )}
      </div>
    </div>
  )
}

export default Sidebar