// src/components/sections/Cursos.tsx
import '../../css/Cursos.css'

// Defina as interfaces para as tipagens
interface Aula {
  id: number
  titulo: string
  duracao: string
  video: string
}

interface Curso {
  id: number
  titulo: string
  descricao: string
  duracao: string
  nivel: string
  progresso: number
  icone: string
  aulas: number
  gratuito: boolean
  videoUrl: string
  playlist: Aula[]
}

const Cursos = () => {
  const cursos: Curso[] = [
    {
      id: 1,
      titulo: 'Orçamento Pessoal',
      descricao: 'Aprenda a criar e manter um orçamento eficiente para controlar suas finanças',
      duracao: '4 semanas',
      nivel: 'Iniciante',
      progresso: 0,
      icone: '💰',
      aulas: 12,
      gratuito: true,
      videoUrl: '/src/assets/videos/Lucas - Professor.mp4', // ⬅️ CAMINHO CORRETO
      playlist: [
        { id: 1, titulo: 'Introdução ao Orçamento', duracao: '15min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 2, titulo: 'Como Criar seu Primeiro Orçamento', duracao: '20min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 3, titulo: 'Controlando Gastos Diários', duracao: '18min', video: '/src/assets/videos/Lucas - Professor.mp4' }
      ]
    },
    {
      id: 2,
      titulo: 'Investimentos para Iniciantes',
      descricao: 'Descubra como fazer seu dinheiro trabalhar para você com investimentos seguros',
      duracao: '6 semanas',
      nivel: 'Intermediário',
      progresso: 0,
      icone: '📈',
      aulas: 18,
      gratuito: false,
      videoUrl: '/src/assets/videos/Lucas - Professor.mp4', // ⬅️ MESMO VÍDEO POR ENQUANTO
      playlist: [
        { id: 1, titulo: 'O que são Investimentos?', duracao: '12min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 2, titulo: 'Tipos de Investimento', duracao: '25min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 3, titulo: 'Como Começar com Pouco Dinheiro', duracao: '22min', video: '/src/assets/videos/Lucas - Professor.mp4' }
      ]
    },
    {
      id: 3,
      titulo: 'Metas Financeiras',
      descricao: 'Planeje e alcance seus objetivos financeiros de curto e longo prazo',
      duracao: '3 semanas',
      nivel: 'Todos os níveis',
      progresso: 0,
      icone: '🎯',
      aulas: 9,
      gratuito: true,
      videoUrl: '/src/assets/videos/Lucas - Professor.mp4',
      playlist: [
        { id: 1, titulo: 'Definindo Metas Realistas', duracao: '14min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 2, titulo: 'Plano de Ação para Metas', duracao: '19min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 3, titulo: 'Acompanhamento e Ajustes', duracao: '16min', video: '/src/assets/videos/Lucas - Professor.mp4' }
      ]
    },
    {
      id: 4,
      titulo: 'Como Sair das Dívidas',
      descricao: 'Estratégias comprovadas para eliminar dívidas e reconstruir suas finanças',
      duracao: '5 semanas',
      nivel: 'Todos os níveis',
      progresso: 0,
      icone: '💳',
      aulas: 15,
      gratuito: true,
      videoUrl: '/src/assets/videos/Lucas - Professor.mp4',
      playlist: [
        { id: 1, titulo: 'Entendendo suas Dívidas', duracao: '17min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 2, titulo: 'Estratégias de Pagamento', duracao: '23min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 3, titulo: 'Negociando com Credores', duracao: '20min', video: '/src/assets/videos/Lucas - Professor.mp4' }
      ]
    },
    {
      id: 5,
      titulo: 'Educação Financeira para Jovens',
      descricao: 'Aprenda desde cedo a ter uma relação saudável com o dinheiro',
      duracao: '4 semanas',
      nivel: 'Iniciante',
      progresso: 0,
      icone: '👨‍🎓',
      aulas: 12,
      gratuito: true,
      videoUrl: '/src/assets/videos/Lucas - Professor.mp4',
      playlist: [
        { id: 1, titulo: 'Dinheiro e Responsabilidade', duracao: '13min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 2, titulo: 'Primeira Mesada', duracao: '16min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 3, titulo: 'Poupar para Sonhos', duracao: '15min', video: '/src/assets/videos/Lucas - Professor.mp4' }
      ]
    },
    {
      id: 6,
      titulo: 'Planejamento para Aposentadoria',
      descricao: 'Prepare seu futuro financeiro com estratégias de longo prazo',
      duracao: '8 semanas',
      nivel: 'Avançado',
      progresso: 0,
      icone: '🏖️',
      aulas: 24,
      gratuito: false,
      videoUrl: '/src/assets/videos/Lucas - Professor.mp4',
      playlist: [
        { id: 1, titulo: 'Por que Planejar a Aposentadoria?', duracao: '18min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 2, titulo: 'Calculando suas Necessidades', duracao: '26min', video: '/src/assets/videos/Lucas - Professor.mp4' },
        { id: 3, titulo: 'Investimentos para Longo Prazo', duracao: '24min', video: '/src/assets/videos/Lucas - Professor.mp4' }
      ]
    }
  ]

  const handleInscricao = (cursoId: number) => {
    alert(`Inscrição realizada no curso ${cursoId}! Em breve você terá acesso.`)
  }

  const handlePreviewVideo = (videoUrl: string) => {
    // Abre o vídeo em uma nova aba ou modal
    window.open(videoUrl, '_blank')
  }

  const handleVerPlaylist = (curso: Curso) => {
    // Aqui você pode abrir uma modal com a playlist completa
    const aulasList = curso.playlist.map((aula: Aula) => `• ${aula.titulo} (${aula.duracao})`).join('\n')
    alert(`Playlist do curso: ${curso.titulo}\n\n${aulasList}`)
  }

  return (
    <div className="cursos-container">
      <div className="cursos-header">
        <h1>Cursos de Educação Financeira</h1>
        <p>Aprenda a gerenciar seu dinheiro com nossa plataforma completa de ensino</p>
      </div>

      <div className="cursos-grid">
        {cursos.map(curso => (
          <div key={curso.id} className="curso-card">
            <div className="curso-header">
              <div className="curso-icon">{curso.icone}</div>
              <div className="curso-badges">
                {curso.gratuito && <span className="badge free">Gratuito</span>}
                <span className="badge level">{curso.nivel}</span>
              </div>
            </div>
            
            <div className="curso-content">
              <h3>{curso.titulo}</h3>
              <p>{curso.descricao}</p>
              
              <div className="curso-info">
                <div className="info-item">
                  <span className="info-icon">⏱️</span>
                  <span>{curso.duracao}</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">📚</span>
                  <span>{curso.aulas} aulas</span>
                </div>
              </div>

              {/* BOTÕES DE AÇÃO */}
              <div className="curso-actions">
                <button 
                  className="preview-btn"
                  onClick={() => handlePreviewVideo(curso.videoUrl)}
                  title="Ver vídeo de introdução"
                >
                  🎥 Ver Preview
                </button>
                
                <button 
                  className="playlist-btn"
                  onClick={() => handleVerPlaylist(curso)}
                  title="Ver playlist completa"
                >
                  📋 Ver Aulas
                </button>
              </div>

              {curso.progresso > 0 ? (
                <div className="curso-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${curso.progresso}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">{curso.progresso}% concluído</span>
                </div>
              ) : (
                <button 
                  className={`inscrever-btn ${curso.gratuito ? 'free' : 'premium'}`}
                  onClick={() => handleInscricao(curso.id)}
                >
                  {curso.gratuito ? 'Começar Agora' : 'Ver Planos'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="cursos-footer">
        <h2>Por que fazer nossos cursos?</h2>
        <div className="beneficios-grid">
          <div className="beneficio">
            <span className="beneficio-icon">🎯</span>
            <h4>Conteúdo Prático</h4>
            <p>Aplicação imediata no seu dia a dia</p>
          </div>
          <div className="beneficio">
            <span className="beneficio-icon">👨‍🏫</span>
            <h4>Especialistas</h4>
            <p>Professores com experiência de mercado</p>
          </div>
          <div className="beneficio">
            <span className="beneficio-icon">📱</span>
            <h4>Acesso Mobile</h4>
            <p>Estude onde e quando quiser</p>
          </div>
          <div className="beneficio">
            <span className="beneficio-icon">📜</span>
            <h4>Certificado</h4>
            <p>Certificado de conclusão</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cursos