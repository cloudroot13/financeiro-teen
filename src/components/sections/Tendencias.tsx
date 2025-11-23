// src/components/sections/Tendencias.tsx
import '../../css/Tendencias.css'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

const Tendencias = () => {
  const data = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    datasets: [
      {
        label: 'Receitas',
        data: [3200, 4500, 3800, 5200, 4800, 5700],
        borderColor: 'rgba(34, 197, 94, 1)',
        backgroundColor: 'rgba(34, 197, 94, 0.15)',
        tension: 0.35,
        fill: true,
        pointRadius: 3,
      },
      {
        label: 'Despesas',
        data: [2800, 3900, 3500, 4100, 4300, 4600],
        borderColor: 'rgba(239, 68, 68, 1)',
        backgroundColor: 'rgba(239, 68, 68, 0.12)',
        tension: 0.35,
        fill: true,
        pointRadius: 3,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false as const,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: { color: '#e5e5e5', font: { size: 11 } },
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#a3a3a3', font: { size: 11 } },
      },
      y: {
        grid: { color: '#262626' },
        ticks: { color: '#737373', font: { size: 11 } },
      },
    },
  }

  return (
    <div className="tend-root">
      <div className="tend-header">
        <h1>Tendências</h1>
        <span className="tend-subtitle">
          Compare a evolução de receitas e despesas ao longo dos meses.
        </span>
      </div>

      <div className="tend-main">
        <div className="tend-chart-card">
          <div className="tend-chart-header">
            <span className="chart-title">Receitas x Despesas</span>
            <span className="chart-period">Últimos 6 meses</span>
          </div>
          <div className="tend-chart-wrapper">
            <Line data={data} options={options} />
          </div>
        </div>

        <div className="tend-side-card">
          <span className="side-title">Insights principais</span>
          <ul className="side-list">
            <li>
              <span className="dot green" />
              <span>Receitas cresceram em 4 de 6 meses.</span>
            </li>
            <li>
              <span className="dot red" />
              <span>Despesas subiram mais em Maio.</span>
            </li>
            <li>
              <span className="dot blue" />
              <span>Junho teve o melhor saldo do período.</span>
            </li>
          </ul>

          <div className="tend-metric">
            <span className="metric-label">Tendência geral</span>
            <span className="metric-value positive">Levemente positiva</span>
            <span className="metric-detail">
              Receitas acima das despesas na média do semestre.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tendencias
