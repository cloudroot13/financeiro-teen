// src/components/sections/Investimentos.tsx
import '../../css/Investimentos.css'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const Investimentos = () => {
  const data = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    datasets: [
      {
        label: 'Patrimônio (R$)',
        data: [32000, 34500, 36000, 38800, 42000, 45200],
        backgroundColor: 'rgba(59, 130, 246, 0.85)', // azul
        borderRadius: 6,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false as const,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#a3a3a3',
          font: { size: 11 },
        },
      },
      y: {
        grid: {
          color: '#262626',
        },
        ticks: {
          color: '#737373',
          font: { size: 11 },
        },
      },
    },
  }

  return (
    <div className="invest-root">
      <div className="invest-header">
        <h1>Investimentos</h1>
        <span className="invest-subtitle">
          Acompanhe a evolução do seu patrimônio ao longo dos meses
        </span>
      </div>

      {/* cards de resumo */}
      <div className="invest-summary">
        <div className="invest-card">
          <span className="card-label">Patrimônio total</span>
          <span className="card-value">R$ 45.200</span>
          <span className="card-detail positive">+8,5% este mês</span>
        </div>

        <div className="invest-card">
          <span className="card-label">Rendimento mensal</span>
          <span className="card-value">R$ 850</span>
          <span className="card-detail positive">+12% vs último mês</span>
        </div>

        <div className="invest-card">
          <span className="card-label">Meta anual</span>
          <span className="card-value">75%</span>
          <span className="card-detail">R$ 34.000 de R$ 45.000</span>
        </div>
      </div>

      {/* gráfico + resumo lateral */}
      <div className="invest-bottom">
        <div className="invest-chart-card">
          <div className="invest-chart-header">
            <span className="chart-title">Evolução do patrimônio</span>
            <span className="chart-period">Últimos 6 meses</span>
          </div>
          <div className="invest-chart-wrapper">
            <Bar data={data} options={options} />
          </div>
        </div>

        <div className="invest-side-card">
          <span className="side-title">Resumo rápido</span>
          <ul className="side-list">
            <li>
              <span className="dot blue" />
              <span>Aporte médio mensal: R$ 1.000</span>
            </li>
            <li>
              <span className="dot green" />
              <span>Rentabilidade média: +0,9% ao mês</span>
            </li>
            <li>
              <span className="dot yellow" />
              <span>Foco atual: renda variável moderada</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Investimentos
