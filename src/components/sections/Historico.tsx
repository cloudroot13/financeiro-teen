// src/components/sections/Historico.tsx
import '../../css/Historico.css'

const Historico = () => {
  const movimentos = [
    { data: '05 Jul', tipo: 'Receita', desc: 'Freelancer', valor: '+ R$ 750,00', classe: 'positivo' },
    { data: '04 Jul', tipo: 'Despesa', desc: 'Supermercado', valor: '- R$ 320,00', classe: 'negativo' },
    { data: '03 Jul', tipo: 'Despesa', desc: 'Transporte', valor: '- R$ 80,00', classe: 'negativo' },
    { data: '02 Jul', tipo: 'Despesa', desc: 'Streaming', valor: '- R$ 45,00', classe: 'negativo' },
    { data: '01 Jul', tipo: 'Receita', desc: 'Salário', valor: '+ R$ 3.500,00', classe: 'positivo' },
  ]

  return (
    <div className="historico-root">
      <div className="historico-header">
        <h1>Histórico</h1>
        <span className="historico-subtitle">
          Veja seus últimos lançamentos em ordem cronológica.
        </span>
      </div>

      {/* filtros simples */}
      <div className="historico-filtros">
        <div className="filtro-group">
          <label>Período</label>
          <select>
            <option>Últimos 7 dias</option>
            <option>Últimos 30 dias</option>
            <option>Este ano</option>
          </select>
        </div>

        <div className="filtro-group">
          <label>Tipo</label>
          <select>
            <option>Todos</option>
            <option>Receitas</option>
            <option>Despesas</option>
          </select>
        </div>

        <div className="filtro-group full">
          <label>Buscar por descrição</label>
          <input placeholder="Ex: aluguel, mercado, salário..." />
        </div>
      </div>

      {/* lista */}
      <div className="historico-list-card">
        <div className="historico-list-header">
          <span className="col-data">Data</span>
          <span className="col-tipo">Tipo</span>
          <span className="col-desc">Descrição</span>
          <span className="col-valor">Valor</span>
        </div>

        <ul className="historico-lista">
          {movimentos.map((mov, index) => (
            <li key={index} className="historico-item">
              <span className="col-data">{mov.data}</span>
              <span className="col-tipo">{mov.tipo}</span>
              <span className="col-desc">{mov.desc}</span>
              <span className={`col-valor ${mov.classe}`}>{mov.valor}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Historico
