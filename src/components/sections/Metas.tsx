// src/components/sections/Metas.tsx
import '../../css/Metas.css'

const Metas = () => {
  const metas = [
    {
      id: 1,
      titulo: 'Reserva de emergência',
      descricao: 'Guardar 6 meses de despesas fixas',
      atual: 3000,
      total: 5000,
    },
    {
      id: 2,
      titulo: 'Quitar cartão de crédito',
      descricao: 'Zerar dívidas rotativas',
      atual: 700,
      total: 2000,
    },
    {
      id: 3,
      titulo: 'Investir em estudos',
      descricao: 'Curso de programação e certificações',
      atual: 1200,
      total: 2500,
    },
  ]

  const somaAtual = metas.reduce((acc, m) => acc + m.atual, 0)
  const somaTotal = metas.reduce((acc, m) => acc + m.total, 0)
  const porcentagemGeral = Math.round((somaAtual / somaTotal) * 100)

  return (
    <div className="metas-root">
      <div className="metas-header">
        <h1>Metas</h1>
        <span className="metas-subtitle">
          Acompanhe o progresso dos seus objetivos financeiros
        </span>
      </div>

      {/* cards de resumo no topo */}
      <div className="metas-summary">
        <div className="metas-card">
          <span className="card-label">Metas ativas</span>
          <span className="card-value">{metas.length}</span>
          <span className="card-detail">Objetivos em andamento</span>
        </div>

        <div className="metas-card">
          <span className="card-label">Progresso geral</span>
          <span className="card-value">{porcentagemGeral}%</span>
          <span className="card-detail">
            R$ {somaAtual.toLocaleString('pt-BR')} de R$ {somaTotal.toLocaleString('pt-BR')}
          </span>
        </div>

        <div className="metas-card">
          <span className="card-label">Meta mais avançada</span>
          <span className="card-value">Reserva de emergência</span>
          <span className="card-detail">60% concluída</span>
        </div>
      </div>

      {/* lista de metas com barras de progresso */}
      <div className="metas-bottom">
        <div className="metas-list-card">
          <div className="metas-list-header">
            <span className="list-title">Metas detalhadas</span>
            <span className="list-filter">Visão do ano atual</span>
          </div>

          <ul className="metas-list">
            {metas.map((meta) => {
              const percent = Math.round((meta.atual / meta.total) * 100)
              return (
                <li key={meta.id} className="meta-row">
                  <div className="meta-main">
                    <span className="meta-title">{meta.titulo}</span>
                    <span className="meta-description">{meta.descricao}</span>
                  </div>

                  <div className="meta-side">
                    <span className="meta-percent">{percent}%</span>
                    <div className="meta-bar">
                      <div
                        className={`meta-bar-fill ${
                          percent >= 80 ? 'good' : percent <= 40 ? 'alert' : ''
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="meta-detail">
                      R$ {meta.atual.toLocaleString('pt-BR')} de R$ {meta.total.toLocaleString('pt-BR')}
                    </span>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="metas-side-card">
          <span className="side-title">Dicas rápidas</span>
          <ul className="side-list">
            <li>
              <span className="dot blue" />
              <span>Defina prazos realistas para cada meta.</span>
            </li>
            <li>
              <span className="dot green" />
              <span>Priorize metas de segurança, como reserva e dívidas.</span>
            </li>
            <li>
              <span className="dot yellow" />
              <span>Revise suas metas uma vez por mês.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Metas
