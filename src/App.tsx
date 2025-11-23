// src/App.tsx
import { useState, useEffect } from 'react'
import Login from './components/Login'
import Dashboard from './components/sections/Dashboard'
import LandingPage from './components/LandingPage'
import './css/App.css'
import { ProfileProvider } from './context/ProfileContext'

function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'dashboard'>('landing')
  const [isLoading, setIsLoading] = useState(true)

  // Verificar se o usuário já está logado
  useEffect(() => {
    const checkAuth = () => {
      const userToken = localStorage.getItem('userToken')
      const hasVisitedBefore = localStorage.getItem('hasVisitedBefore')
      
      if (userToken) {
        // Usuário já logado - vai direto pro dashboard
        setCurrentPage('dashboard')
      } else if (!hasVisitedBefore) {
        // Primeira visita - mostrar landing page
        localStorage.setItem('hasVisitedBefore', 'true')
        setCurrentPage('landing')
      } else {
        // Já visitou antes, mas não está logado - vai pra login
        setCurrentPage('login')
      }
      
      setIsLoading(false)
    }

    checkAuth()
  }, [])

  const handleNavigateToLogin = () => {
    setCurrentPage('login')
  }

  const handleLoginSuccess = () => {
    setCurrentPage('dashboard')
  }

  const handleLogout = () => {
    // Limpar dados do usuário
    localStorage.removeItem('userToken')
    localStorage.removeItem('hasVisitedBefore') // Opcional: resetar visita
    // Redirecionar para landing page
    setCurrentPage('landing')
  }

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Carregando...</p>
      </div>
    )
  }

  return (
    <ProfileProvider>
      <div className="app-root">
        {currentPage === 'landing' ? (
          <LandingPage 
            onNavigateToLogin={handleNavigateToLogin}
            // ⬆️ APENAS esta prop - removi a onNavigateToDashboard
          />
        ) : currentPage === 'login' ? (
          <Login 
            onLogin={handleLoginSuccess}
            onBackToLanding={() => setCurrentPage('landing')}
          />
        ) : (
          <Dashboard onLogout={handleLogout} />
        )}
      </div>
    </ProfileProvider>
  )
}

export default App