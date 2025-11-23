// src/components/sections/Receitas.tsx
import '../../css/Receitas.css'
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

const Receitas = () => {
  const data = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    datasets: [
      {
        label: 'Receitas (R$)',
        data: [3200, 4500, 3800, 5200, 4800, 5700],
        backgroundColor: 'rgba(34, 197, 94, 0.8)', // verde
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
    <div className="receitas-root">
      <div className="receitas-header">
        <h1>Receitas</h1>
        <span className="receitas-subtitle">
          Visão geral das entradas de dinheiro no mês
        </span>
      </div>

      {/* Resumo em cards */}
      <div className="receitas-summary">
        <div className="receitas-card">
          <span className="card-label">Receita total no mês</span>
          <span className="card-value positive">R$ 27.000</span>
          <span className="card-detail positive">+12% vs último mês</span>
        </div>

        <div className="receitas-card">
          <span className="card-label">Receita média</span>
          <span className="card-value">R$ 4.500</span>
          <span className="card-detail">Base nas últimas 6 entradas</span>
        </div>

        <div className="receitas-card">
          <span className="card-label">Próxima receita prevista</span>
          <span className="card-value">R$ 5.800</span>
          <span className="card-detail">Previsão para julho</span>
        </div>
      </div>

      {/* Gráfico + lista de principais fontes */}
      <div className="receitas-bottom">
        <div className="receitas-chart-card">
          <div className="receitas-chart-header">
            <span className="chart-title">Receitas mensais</span>
            <span className="chart-period">Últimos 6 meses</span>
          </div>
          <div className="receitas-chart-wrapper">
            <Bar data={data} options={options} />
          </div>
        </div>

        <div className="receitas-side-card">
          <span className="side-title">Principais fontes</span>
          <ul className="side-list">
            <li>
              <span className="dot green" />
              <span>Salário • R$ 18.000</span>
            </li>
            <li>
              <span className="dot blue" />
              <span>Freelancer • R$ 5.500</span>
            </li>
            <li>
              <span className="dot yellow" />
              <span>Investimentos • R$ 3.500</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Receitas
