// src/components/sections/Relatorios.tsx
import '../../css/Relatorios.css'

const Relatorios = () => {
  return (
    <div className="relatorios-root">
      <div className="relatorios-header">
        <h1>Relatórios</h1>
        <span className="relatorios-subtitle">
          Gere visões detalhadas das suas finanças para análise e planejamento.
        </span>
      </div>

      {/* Cards de visão geral */}
      <div className="relatorios-summary">
        <div className="rel-card">
          <span className="rel-label">Saldo atual</span>
          <span className="rel-value positive">R$ 12.450,00</span>
          <span className="rel-detail">+ R$ 1.200 este mês</span>
        </div>

        <div className="rel-card">
          <span className="rel-label">Receitas no mês</span>
          <span className="rel-value">R$ 8.700,00</span>
          <span className="rel-detail">+12% vs mês anterior</span>
        </div>

        <div className="rel-card">
          <span className="rel-label">Despesas no mês</span>
          <span className="rel-value negative">R$ 6.300,00</span>
          <span className="rel-detail">-5% vs mês anterior</span>
        </div>

        <div className="rel-card">
          <span className="rel-label">Metas concluídas</span>
          <span className="rel-value">3 / 5</span>
          <span className="rel-detail">2 metas em andamento</span>
        </div>
      </div>

      {/* Bloco com “tipos de relatório” */}
      <div className="rel-main">
        <div className="rel-panel">
          <div className="rel-panel-header">
            <h2>Relatórios disponíveis</h2>
            <span className="rel-filter">Período: mês atual</span>
          </div>

          <div className="rel-types">
            <div className="rel-type-item">
              <div className="rel-type-text">
                <h3>Relatório Mensal</h3>
                <p>Análise detalhada das receitas, despesas e saldo.</p>
              </div>
              <div className="rel-type-actions">
                <button className="btn-primary">Gerar PDF</button>
                <button className="btn-ghost">Exportar CSV</button>
              </div>
            </div>

            <div className="rel-type-item">
              <div className="rel-type-text">
                <h3>Relatório Anual</h3>
                <p>Visão consolidada do ano com comparativos mensais.</p>
              </div>
              <div className="rel-type-actions">
                <button className="btn-primary">Gerar PDF</button>
                <button className="btn-ghost">Exportar CSV</button>
              </div>
            </div>

            <div className="rel-type-item">
              <div className="rel-type-text">
                <h3>Relatório por categoria</h3>
                <p>Mostra onde você mais gasta ou recebe dinheiro.</p>
              </div>
              <div className="rel-type-actions">
                <button className="btn-primary">Gerar PDF</button>
                <button className="btn-ghost">Exportar CSV</button>
              </div>
            </div>
          </div>
        </div>

        {/* “Prévia” de tabela de relatório */}
        <div className="rel-panel rel-table-panel">
          <div className="rel-panel-header">
            <h2>Prévia rápida</h2>
            <span className="rel-filter">Últimos lançamentos</span>
          </div>

          <div className="rel-table-wrapper">
            <table className="rel-table">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Tipo</th>
                  <th>Descrição</th>
                  <th>Valor</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>05 Jul</td>
                  <td>Receita</td>
                  <td>Freelancer</td>
                  <td className="val-positive">+ R$ 750,00</td>
                </tr>
                <tr>
                  <td>04 Jul</td>
                  <td>Despesa</td>
                  <td>Supermercado</td>
                  <td className="val-negative">- R$ 320,00</td>
                </tr>
                <tr>
                  <td>03 Jul</td>
                  <td>Despesa</td>
                  <td>Transporte</td>
                  <td className="val-negative">- R$ 80,00</td>
                </tr>
                <tr>
                  <td>01 Jul</td>
                  <td>Receita</td>
                  <td>Salário</td>
                  <td className="val-positive">+ R$ 3.500,00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Relatorios
