// src/components/Header.tsx
import { useEffect, useRef, useState } from 'react'
import '../css/Header.css'

interface HeaderProps {
  onToggleSidebar: () => void
  sidebarOpen: boolean
  activeSection: string
  onOpenProfile: () => void
  onLogout?: () => void // ⬅️ NOVA PROP OPCIONAL
}

const sectionInfo: Record<string, { title: string; subtitle: string }> = {
  receitas: {
    title: 'Receitas',
    subtitle: 'Visão geral das entradas de dinheiro',
  },
  despesas: {
    title: 'Despesas',
    subtitle: 'Acompanhe para onde o dinheiro está indo',
  },
  investimentos: {
    title: 'Investimentos',
    subtitle: 'Evolução do seu patrimônio financeiro',
  },
  metas: {
    title: 'Metas',
    subtitle: 'Progresso dos seus objetivos financeiros',
  },
  relatorios: {
    title: 'Relatórios',
    subtitle: 'Visões detalhadas para análise e planejamento',
  },
  historico: {
    title: 'Histórico',
    subtitle: 'Últimos lançamentos em ordem cronológica',
  },
  tendencias: {
    title: 'Tendências',
    subtitle: 'Comparação entre receitas e despesas ao longo do tempo',
  },
  perfil: {
    title: 'Perfil financeiro',
    subtitle: 'Edite suas informações de usuário e metas principais',
  },
}

const Header = ({
  onToggleSidebar,
  sidebarOpen,
  activeSection,
  onOpenProfile,
  onLogout, // ⬅️ NOVA PROP
}: HeaderProps) => {
  const info =
    sectionInfo[activeSection] ?? {
      title: 'Painel',
      subtitle: 'Resumo geral das suas finanças',
    }

  // lógica de mostrar/ocultar no topo
  const [visible, setVisible] = useState(true)
  const hovering = useRef(false)

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (e.clientY < 80) {
        setVisible(true)
      } else if (!hovering.current) {
        setVisible(false)
      }
    }

    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  const handleEnter = () => {
    hovering.current = true
    setVisible(true)
  }

  const handleLeave = () => {
    hovering.current = false
  }

  return (
    <header
      className={`app-header ${visible ? 'visible' : 'hidden'}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="header-left">
        <button
          type="button"
          className="burger-btn"
          onClick={onToggleSidebar}
        >
          <span className={`burger-line ${sidebarOpen ? 'open' : ''}`} />
          <span className={`burger-line ${sidebarOpen ? 'open' : ''}`} />
          <span className={`burger-line ${sidebarOpen ? 'open' : ''}`} />
        </button>

        <div className="header-title">
          <h1>{info.title}</h1>
          <span className="header-subtitle">{info.subtitle}</span>
        </div>
      </div>

      <div className="header-right">
        {/* Botão de Logout - só aparece se onLogout for passado */}
        {onLogout && (
          <button
            type="button"
            className="header-logout-btn"
            onClick={onLogout}
          >
            Sair
          </button>
        )}

        <button
          type="button"
          className="header-profile-btn"
          onClick={onOpenProfile}
        >
          Perfil
        </button>

        <span className="header-greet">Olá, Usuário</span>

        <div className="header-user-pill">
          <span className="user-avatar-mini">JS</span>
          <span className="user-role">Financeiro Teen</span>
        </div>
      </div>
    </header>
  )
}

export default Header