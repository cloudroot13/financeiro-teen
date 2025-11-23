// src/components/sections/Despesas.tsx
import { useEffect, useState } from 'react'
import '../../css/Despesas.css'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import {
  listarTransacoes,
  criarTransacao,
  listarCategorias,
  type Transacao,
  type Categoria,
} from '../../services/api'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const Despesas = () => {
  const [despesas, setDespesas] = useState<Transacao[]>([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loadingCategorias, setLoadingCategorias] = useState(true)

  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [novaDespesa, setNovaDespesa] = useState({
    id_categoria: 0,
    descricao: '',
    valor: '',
    data: new Date().toISOString().slice(0, 10), // yyyy-MM-dd
  })

  const carregarDespesas = async () => {
    try {
      setLoading(true)
      setErro(null)
      const transacoes = await listarTransacoes()
      const apenasDespesas = transacoes.filter((t) => t.tipo === 'despesa')
      setDespesas(apenasDespesas)
    } catch (e) {
      console.error(e)
      setErro('Erro ao carregar despesas.')
    } finally {
      setLoading(false)
    }
  }

  const carregarCategorias = async () => {
    try {
      setLoadingCategorias(true)
      const data = await listarCategorias()
      setCategorias(data)

      // define categoria padrão se ainda não tiver nenhuma
      if (data.length > 0) {
        setNovaDespesa((prev) => ({
          ...prev,
          id_categoria: prev.id_categoria || data[0].id_categoria,
        }))
      }
    } catch (e) {
      console.error(e)
      setErro('Erro ao carregar categorias.')
    } finally {
      setLoadingCategorias(false)
    }
  }

  useEffect(() => {
    carregarDespesas()
    carregarCategorias()
  }, [])

  const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

  const agora = new Date()
  const anoAtual = agora.getFullYear()

  const mapaMesValor = new Map<string, number>()

  for (const d of despesas) {
    const data = new Date(d.data)
    if (isNaN(data.getTime())) continue
    if (data.getFullYear() !== anoAtual) continue

    const mes = data.getMonth()
    const chave = `${anoAtual}-${mes}`
    const valorAtual = mapaMesValor.get(chave) ?? 0
    mapaMesValor.set(chave, valorAtual + d.valor)
  }

  const chavesOrdenadas = Array.from(mapaMesValor.keys()).sort((a, b) => {
    const [anoA, mesA] = a.split('-').map(Number)
    const [anoB, mesB] = b.split('-').map(Number)
    if (anoA !== anoB) return anoA - anoB
    return mesA - mesB
  })

  const labels = chavesOrdenadas.map((chave) => {
    const [, mes] = chave.split('-').map(Number)
    return `${monthNames[mes]}`
  })

  const valores = chavesOrdenadas.map((chave) => mapaMesValor.get(chave) ?? 0)

  const dataChart = {
    labels,
    datasets: [
      {
        label: 'Despesas (R$)',
        data: valores,
        backgroundColor: 'rgba(239, 68, 68, 0.85)',
        borderRadius: 6,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false as const,
    plugins: {
      legend: { display: false },
      tooltip: { mode: 'index' as const, intersect: false },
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

  const mesAtual = agora.getMonth()
  const despesasMesAtual = despesas.filter((d) => {
    const data = new Date(d.data)
    if (isNaN(data.getTime())) return false
    return data.getMonth() === mesAtual && data.getFullYear() === anoAtual
  })

  const totalMesAtual = despesasMesAtual.reduce((acc, d) => acc + d.valor, 0)

  const formatarValor = (valor: number) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target
    setNovaDespesa((prev) => ({
      ...prev,
      [name]: name === 'id_categoria' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setSaving(true)
      setErro(null)

      await criarTransacao({
        id_categoria: novaDespesa.id_categoria,
        tipo: 'despesa',
        descricao: novaDespesa.descricao,
        valor: Number(novaDespesa.valor),
        data: novaDespesa.data,
      })

      await carregarDespesas()

      setNovaDespesa((prev) => ({
        ...prev,
        descricao: '',
        valor: '',
      }))
      setShowForm(false)
    } catch (err) {
      console.error(err)
      setErro('Erro ao salvar despesa.')
    } finally {
      setSaving(false)
    }
  }

  // só categorias que podem ser usadas em despesas
  const categoriasDespesas = categorias.filter(
    (c) => c.tipo === 'despesa' || c.tipo === 'ambos',
  )

  const podeSalvar = !loadingCategorias && categoriasDespesas.length > 0

  return (
    <div className="despesas-root">
      <div className="despesas-header">
        <div>
          <h1>Despesas</h1>
          <span className="despesas-subtitle">
            Acompanhe para onde o seu dinheiro está indo.
          </span>
        </div>

        <button
          type="button"
          className="nova-despesa-btn"
          onClick={() => setShowForm((v) => !v)}
        >
          {showForm ? 'Fechar' : 'Nova despesa'}
        </button>
      </div>

      {showForm && (
        <form className="nova-despesa-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Descrição</label>
              <input
                name="descricao"
                value={novaDespesa.descricao}
                onChange={handleChange}
                placeholder="Ex: Mercado, Uber, Aluguel..."
                required
              />
            </div>

            <div className="form-group">
              <label>Valor (R$)</label>
              <input
                name="valor"
                type="number"
                step="0.01"
                value={novaDespesa.valor}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Data</label>
              <input
                name="data"
                type="date"
                value={novaDespesa.data}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Categoria</label>
              {loadingCategorias ? (
                <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>
                  Carregando categorias...
                </span>
              ) : categoriasDespesas.length === 0 ? (
                <span style={{ fontSize: '0.8rem', color: '#f97316' }}>
                  Nenhuma categoria de despesa cadastrada.  
                  Vá em <strong>Categorias</strong> e crie uma primeiro.
                </span>
              ) : (
                <select
                  name="id_categoria"
                  value={novaDespesa.id_categoria}
                  onChange={handleChange}
                  required
                >
                  {categoriasDespesas.map((cat) => (
                    <option key={cat.id_categoria} value={cat.id_categoria}>
                      {cat.id_categoria} - {cat.nome}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="salvar-despesa-btn"
            disabled={saving || !podeSalvar}
          >
            {saving ? 'Salvando...' : 'Salvar despesa'}
          </button>
        </form>
      )}

      {erro && (
        <div style={{ fontSize: '0.85rem', color: '#ef4444', marginBottom: 8 }}>
          {erro}
        </div>
      )}

      {/* cards de resumo */}
      <div className="despesas-summary">
        <div className="despesas-card">
          <span className="card-label">Despesa total no mês</span>
          <span className="card-value negative">
            {loading ? '...' : formatarValor(totalMesAtual)}
          </span>
          <span className="card-detail negative">
            {loading
              ? 'Carregando...'
              : despesasMesAtual.length === 0
              ? 'Nenhuma despesa registrada este mês.'
              : `${despesasMesAtual.length} lançamentos.`}
          </span>
        </div>

        <div className="despesas-card">
          <span className="card-label">Qtd. de despesas (ano)</span>
          <span className="card-value">
            {loading ? '...' : despesas.length}
          </span>
          <span className="card-detail">
            {loading ? '' : 'Considerando todas as despesas do ano atual.'}
          </span>
        </div>

        <div className="despesas-card">
          <span className="card-label">Meses com gasto registrado</span>
          <span className="card-value">
            {loading ? '...' : chavesOrdenadas.length}
          </span>
          <span className="card-detail">
            {loading ? '' : 'Baseado nas despesas retornadas pela API.'}
          </span>
        </div>
      </div>

      {/* gráfico + painel lateral */}
      <div className="despesas-bottom">
        <div className="despesas-chart-card">
          <div className="despesas-chart-header">
            <span className="chart-title">Despesas mensais</span>
            <span className="chart-period">Ano atual</span>
          </div>
          <div className="despesas-chart-wrapper">
            {loading ? (
              <div style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
                Carregando gráfico...
              </div>
            ) : labels.length === 0 ? (
              <div style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
                Nenhuma despesa encontrada para o ano atual.
              </div>
            ) : (
              <Bar data={dataChart} options={options} />
            )}
          </div>
        </div>

        <div className="despesas-side-card">
          <span className="side-title">Categorias principais</span>
          <ul className="side-list">
            <li>
              <span className="dot red" />
              <span>Moradia • Exemplo</span>
            </li>
            <li>
              <span className="dot yellow" />
              <span>Alimentação • Exemplo</span>
            </li>
            <li>
              <span className="dot blue" />
              <span>Transporte • Exemplo</span>
            </li>
            <li>
              <span className="dot gray" />
              <span>Lazer • Exemplo</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Despesas
