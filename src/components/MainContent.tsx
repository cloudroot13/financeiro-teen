// src/components/MainContent.tsx
import { useEffect, useState } from 'react'
import '../css/MainContent.css'
import Receitas from './sections/Receitas'
import Despesas from './sections/Despesas'
import Investimentos from './sections/Investimentos'
import Metas from './sections/Metas'
import Relatorios from './sections/Relatorios'
import Historico from './sections/Historico'
import Tendencias from './sections/Tendencias'
import Perfil from './sections/Perfil'
import { listarTransacoes } from '../services/api'
import type { Transacao } from '../services/api'
import Categorias from './sections/Categorias'
import Cursos from './sections/Cursos'


interface MainContentProps {
  activeSection: string
}

const MainContent = ({ activeSection }: MainContentProps) => {
  const [transacoes, setTransacoes] = useState<Transacao[]>([])
  const [loadingSummary, setLoadingSummary] = useState(true)
  const [erroSummary, setErroSummary] = useState<string | null>(null)

  useEffect(() => {
    const carregar = async () => {
      try {
        setLoadingSummary(true)
        setErroSummary(null)
        const data = await listarTransacoes()
        setTransacoes(data)
      } catch (e) {
        console.error(e)
        setErroSummary('Erro ao carregar resumo financeiro.')
      } finally {
        setLoadingSummary(false)
      }
    }

    carregar()
  }, [])

  const formatarValor = (valor: number) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  // filtra apenas transações do mês atual
  const agora = new Date()
  const mesAtual = agora.getMonth()
  const anoAtual = agora.getFullYear()

  const transacoesMes = transacoes.filter((t) => {
    const d = new Date(t.data)
    if (isNaN(d.getTime())) return false
    return d.getMonth() === mesAtual && d.getFullYear() === anoAtual
  })

  const totalReceitasMes = transacoesMes
    .filter((t) => t.tipo === 'receita')
    .reduce((acc, t) => acc + t.valor, 0)

  const totalDespesasMes = transacoesMes
    .filter((t) => t.tipo === 'despesa')
    .reduce((acc, t) => acc + t.valor, 0)

  const saldo = totalReceitasMes - totalDespesasMes

  return (
    <div className="content-root">
      {/* Resumo fixo no topo (agora usando dados reais) */}
      <section className="content-summary">
        <div className="summary-card">
          <span className="summary-label">Saldo atual</span>
          <span className={`summary-value ${saldo >= 0 ? 'positive' : 'negative'}`}>
            {loadingSummary ? '...' : formatarValor(saldo)}
          </span>
          <span className="summary-detail">
            {erroSummary
              ? erroSummary
              : loadingSummary
              ? 'Carregando...'
              : 'Baseado nas transações do mês atual'}
          </span>
        </div>

        <div className="summary-card">
          <span className="summary-label">Receitas no mês</span>
          <span className="summary-value">
            {loadingSummary ? '...' : formatarValor(totalReceitasMes)}
          </span>
          <span className="summary-detail">
            {loadingSummary ? '' : 'Somatório de todas as entradas'}
          </span>
        </div>

        <div className="summary-card">
          <span className="summary-label">Despesas no mês</span>
          <span className="summary-value negative">
            {loadingSummary ? '...' : formatarValor(totalDespesasMes)}
          </span>
          <span className="summary-detail">
            {loadingSummary ? '' : 'Somatório de todas as saídas'}
          </span>
        </div>

        <div className="summary-card">
          <span className="summary-label">Metas concluídas</span>
          <span className="summary-value">3 / 5</span>
          <span className="summary-detail">(por enquanto ainda mockado)</span>
        </div>
      </section>

      {/* Conteúdo principal que troca pela seção */}
      <section className="content-main">
        {activeSection === 'receitas' && <Receitas />}
        {activeSection === 'despesas' && <Despesas />}
        {activeSection === 'investimentos' && <Investimentos />}
        {activeSection === 'metas' && <Metas />}
        {activeSection === 'relatorios' && <Relatorios />}
        {activeSection === 'historico' && <Historico />}
        {activeSection === 'tendencias' && <Tendencias />}
        {activeSection === 'perfil' && <Perfil />}
        {activeSection === 'categorias' && <Categorias />}
        {activeSection === 'cursos' && <Cursos />}
      </section>

      {/* Bloco fixo embaixo: últimas movimentações */}
      <section className="content-bottom">
        <div className="bottom-panel">
          <div className="bottom-header">
            <h2>Últimas movimentações</h2>
            <span className="bottom-filter">Filtro: últimos 7 dias</span>
          </div>

          <ul className="movements-list">
            <li className="movement-row">
              <div className="movement-main">
                <span className="movement-title">Salário</span>
                <span className="movement-tag income">Receita</span>
              </div>
              <div className="movement-side">
                <span className="movement-amount positive">+ R$ 3.500,00</span>
                <span className="movement-date">01 Jul • 08:15</span>
              </div>
            </li>

            <li className="movement-row">
              <div className="movement-main">
                <span className="movement-title">Aluguel</span>
                <span className="movement-tag expense">Despesa fixa</span>
              </div>
              <div className="movement-side">
                <span className="movement-amount negative">- R$ 1.200,00</span>
                <span className="movement-date">02 Jul • 10:03</span>
              </div>
            </li>

            <li className="movement-row">
              <div className="movement-main">
                <span className="movement-title">Investimento em ações</span>
                <span className="movement-tag invest">Investimento</span>
              </div>
              <div className="movement-side">
                <span className="movement-amount negative">- R$ 500,00</span>
                <span className="movement-date">03 Jul • 14:22</span>
              </div>
            </li>

            <li className="movement-row">
              <div className="movement-main">
                <span className="movement-title">Freelancer</span>
                <span className="movement-tag income">Receita extra</span>
              </div>
              <div className="movement-side">
                <span className="movement-amount positive">+ R$ 750,00</span>
                <span className="movement-date">04 Jul • 20:10</span>
              </div>
            </li>
          </ul>
        </div>

        <div className="bottom-panel goals-panel">
          <div className="bottom-header">
            <h2>Metas rápidas</h2>
            <span className="bottom-filter">Esse trimestre</span>
          </div>

          <div className="goal-item">
            <div className="goal-top">
              <span className="goal-title">Montar reserva de emergência</span>
              <span className="goal-percent">60%</span>
            </div>
            <div className="goal-bar">
              <div className="goal-bar-fill" style={{ width: '60%' }} />
            </div>
            <span className="goal-detail">R$ 3.000 de R$ 5.000</span>
          </div>

          <div className="goal-item">
            <div className="goal-top">
              <span className="goal-title">Quitar cartão de crédito</span>
              <span className="goal-percent">35%</span>
            </div>
            <div className="goal-bar">
              <div className="goal-bar-fill negative" style={{ width: '35%' }} />
            </div>
            <span className="goal-detail">R$ 700 de R$ 2.000</span>
          </div>
        </div>
      </section>
    </div>
  )
}

export default MainContent
