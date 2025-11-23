// src/components/LandingPage.tsx
import { useState } from 'react';
import '../css/LandingPage.css';

interface LandingPageProps {
  onNavigateToLogin: () => void;
}

const LandingPage = ({ onNavigateToLogin }: LandingPageProps) => {
  const [email, setEmail] = useState('');

  const handleGetStarted = () => {
    if (email) {
      console.log('Email cadastrado:', email);
    }
    onNavigateToLogin();
  };

  const handleLoginDirect = () => {
    onNavigateToLogin();
  };

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <nav className="landing-nav">
          <div className="logo">
            <h2>Financeiro-teen</h2>
          </div>
          <div className="nav-links">
            <a href="#features">Recursos</a>
            <a href="#cursos">Cursos</a>
            <a href="#benefits">Vantagens</a>
            <button 
              className="login-btn"
              onClick={handleLoginDirect}
            >
              Entrar
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Controle suas finanças de forma <span className="gradient-text">inteligente</span></h1>
          <p>
            Tome decisões financeiras mais conscientes com nosso dashboard 
            completo de educação financeira. Visualize, analise e melhore 
            sua saúde financeira em tempo real.
          </p>
          <div className="hero-actions">
            <div className="email-input">
              <input
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button 
                className="cta-primary"
                onClick={handleGetStarted}
              >
                Começar Agora
              </button>
            </div>
            <span className="cta-subtitle">Experimente grátis • Sem cartão necessário</span>
          </div>
          
          <div className="hero-stats">
            <div className="stat">
              <h3>+10K</h3>
              <span>Usuários</span>
            </div>
            <div className="stat">
              <h3>R$ 5M+</h3>
              <span>Economizados</span>
            </div>
            <div className="stat">
              <h3>4.8★</h3>
              <span>Avaliações</span>
            </div>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="dashboard-preview">
            <div className="preview-header">
              <div className="preview-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <div className="preview-content">
              <div className="preview-chart"></div>
              <div className="preview-cards">
                <div className="preview-card"></div>
                <div className="preview-card"></div>
                <div className="preview-card"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <h2>Recursos Poderosos</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Análise de Gastos</h3>
              <p>Visualize seus gastos por categoria e identifique oportunidades de economia</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Metas Financeiras</h3>
              <p>Defina e acompanhe suas metas de economia e investimentos</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Relatórios Detalhados</h3>
              <p>Relatórios mensais e comparativos para melhor análise</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3>Alertas Inteligentes</h3>
              <p>Receba alertas sobre gastos incomuns e oportunidades</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cursos Section - NOVA SEÇÃO */}
      <section id="cursos" className="cursos">
        <div className="container">
          <h2>Cursos de Educação Financeira</h2>
          <p className="cursos-subtitle">
            Aprenda a gerenciar seu dinheiro com nossa plataforma completa de ensino
          </p>
          <div className="cursos-grid">
            <div className="curso-card">
              <div className="curso-icon">💰</div>
              <h3>Orçamento Pessoal</h3>
              <p>Aprenda a criar e manter um orçamento eficiente para controlar suas finanças</p>
              <div className="curso-info">
                <span className="curso-duration">⏱️ 4 semanas</span>
                <span className="curso-level">Iniciante</span>
              </div>
            </div>
            
            <div className="curso-card">
              <div className="curso-icon">📈</div>
              <h3>Investimentos para Iniciantes</h3>
              <p>Descubra como fazer seu dinheiro trabalhar para você com investimentos seguros</p>
              <div className="curso-info">
                <span className="curso-duration">⏱️ 6 semanas</span>
                <span className="curso-level">Intermediário</span>
              </div>
            </div>
            
            <div className="curso-card">
              <div className="curso-icon">🎯</div>
              <h3>Metas Financeiras</h3>
              <p>Planeje e alcance seus objetivos financeiros de curto e longo prazo</p>
              <div className="curso-info">
                <span className="curso-duration">⏱️ 3 semanas</span>
                <span className="curso-level">Todos os níveis</span>
              </div>
            </div>
            
            <div className="curso-card">
              <div className="curso-icon">💳</div>
              <h3>Como Sair das Dívidas</h3>
              <p>Estratégias comprovadas para eliminar dívidas e reconstruir suas finanças</p>
              <div className="curso-info">
                <span className="curso-duration">⏱️ 5 semanas</span>
                <span className="curso-level">Todos os níveis</span>
              </div>
            </div>
          </div>
          
          <div className="cursos-cta">
            <button className="cta-secondary" onClick={handleGetStarted}>
              Ver Todos os Cursos
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="benefits">
        <div className="container">
          <h2>Por que escolher o Financeiro-teen?</h2>
          <div className="benefits-list">
            <div className="benefit-item">
              <div className="benefit-icon">🔒</div>
              <div className="benefit-content">
                <h3>Segurança em Primeiro Lugar</h3>
                <p>Seus dados financeiros são criptografados e protegidos</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">📱</div>
              <div className="benefit-content">
                <h3>Interface Intuitiva</h3>
                <p>Design limpo e fácil de usar, mesmo para iniciantes</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">⚡</div>
              <div className="benefit-content">
                <h3>Atualizações em Tempo Real</h3>
                <p>Acompanhe suas finanças com dados sempre atualizados</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">🎓</div>
              <div className="benefit-content">
                <h3>Educação Financeira</h3>
                <p>Cursos e conteúdos para melhorar seu conhecimento financeiro</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="container">
          <h2>Pronto para transformar suas finanças?</h2>
          <p>Junte-se a milhares de pessoas que já alcançaram a liberdade financeira</p>
          <button 
            className="cta-primary large"
            onClick={handleGetStarted}
          >
            Começar Agora - Grátis
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Financeiro-teen</h3>
              <p>Educação financeira para todos</p>
            </div>
            <div className="footer-section">
              <h4>Produto</h4>
              <a href="#features">Recursos</a>
              <a href="#cursos">Cursos</a>
            </div>
            <div className="footer-section">
              <h4>Suporte</h4>
              <a href="#help">Ajuda</a>
              <a href="#contact">Contato</a>
            </div>
            <div className="footer-section">
              <h4>Legal</h4>
              <a href="#privacy">Privacidade</a>
              <a href="#terms">Termos</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Finança+. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;