import { useState } from 'react'
import '../css/Login.css'

interface LoginProps {
  onLogin: () => void
  onBackToLanding?: () => void // ⬅️ Nova prop opcional
}

const Login = ({ onLogin, onBackToLanding }: LoginProps) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.email && formData.password) {
      // Salvar token no localStorage (exemplo)
      localStorage.setItem('userToken', 'fake-jwt-token')
      onLogin()
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleGuestLogin = () => {
    // Login como convidado
    localStorage.setItem('userToken', 'guest-token')
    onLogin()
  }

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Botão de voltar */}
        {onBackToLanding && (
          <button 
            className="back-to-landing-btn"
            onClick={onBackToLanding}
            type="button"
          >
            ← Voltar para a página inicial
          </button>
        )}
        
        <div className="login-header">
          <div className="login-brand">
            <div className="login-logo">₿</div>
            <div>
              <h1>Financeiro-teen</h1>
              <span className="login-badge">Modo Teen • Controle inteligente</span>
            </div>
          </div>
          <p className="login-subtitle">
            Organize suas receitas, despesas e metas em um painel simples e moderno.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email</label>
            <div className="input-wrapper">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                required
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Senha</label>
            <div className="input-wrapper">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Sua senha segura"
                required
              />
            </div>
          </div>
          
          <button type="submit" className="login-btn">
            Entrar
          </button>
        </form>
        
        <div className="login-footer">
          <p>Não tem conta? <a href="#">Cadastre-se</a></p>
          <button 
            className="ghost-btn" 
            type="button"
            onClick={handleGuestLogin}
          >
            Entrar como convidado
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login