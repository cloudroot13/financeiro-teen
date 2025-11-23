import { useEffect, useState } from 'react'
import {
  listarCategorias,
  deletarCategoria,
  criarCategoria,
  type Categoria,
} from '../../services/api'
import '../../css/Categorias.css'

const Categorias = () => {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [carregando, setCarregando] = useState(true)
  const [msg, setMsg] = useState<string | null>(null)
  const [erro, setErro] = useState<string | null>(null)

  const [novaCategoria, setNovaCategoria] = useState({
    nome: '',
    tipo: 'despesa', // padrão
    cor: '#3b82f6',
  })
  const [salvando, setSalvando] = useState(false)

  const carregar = async () => {
    try {
      setCarregando(true)
      setErro(null)
      setMsg(null)
      const data = await listarCategorias()
      setCategorias(data)
    } catch (e: any) {
      setErro(e.message || 'Erro ao carregar categorias')
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja remover esta categoria?')) return
    try {
      setErro(null)
      setMsg(null)
      await deletarCategoria(id)
      setMsg('Categoria removida com sucesso.')
      carregar()
    } catch (e: any) {
      setErro(e.message || 'Erro ao remover categoria')
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target
    setNovaCategoria((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!novaCategoria.nome.trim()) {
      setErro('Preencha o nome da categoria.')
      return
    }

    try {
      setSalvando(true)
      setErro(null)
      setMsg(null)

      await criarCategoria({
        nome: novaCategoria.nome.trim(),
        tipo: novaCategoria.tipo, // 'despesa', 'meta' ou 'ambos'
        cor: novaCategoria.cor,
      })

      setMsg('Categoria criada com sucesso.')
      setNovaCategoria((prev) => ({
        ...prev,
        nome: '',
      }))
      carregar()
    } catch (e: any) {
      setErro(e.message || 'Erro ao criar categoria')
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="categorias-root">
      <div className="categorias-header">
        <div>
          <h1>Categorias</h1>
          <span className="categorias-subtitle">
            Gerencie categorias usadas em <strong>Despesas</strong> e <strong>Metas</strong>.
          </span>
        </div>
      </div>

      {/* 🔹 Formulário de nova categoria */}
      <form className="categorias-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Nome da categoria</label>
            <input
              name="nome"
              value={novaCategoria.nome}
              onChange={handleChange}
              placeholder="Ex: Alimentação, Viagem, Reserva, Cartão..."
            />
          </div>

          <div className="form-group">
            <label>Tipo de uso</label>
            <select
              name="tipo"
              value={novaCategoria.tipo}
              onChange={handleChange}
            >
              <option value="despesa">Despesa</option>
              <option value="meta">Meta</option>
              <option value="ambos">Despesas e Metas</option>
            </select>
          </div>

          <div className="form-group">
            <label>Cor (opcional)</label>
            <input
              name="cor"
              type="color"
              value={novaCategoria.cor}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          className="categorias-save-btn"
          disabled={salvando}
        >
          {salvando ? 'Salvando...' : 'Adicionar categoria'}
        </button>
      </form>

      {/* mensagens */}
      {erro && <div className="alert-erro">{erro}</div>}
      {msg && <div className="alert-ok">{msg}</div>}

      {/* tabela */}
      {carregando ? (
        <div className="loading">Carregando categorias...</div>
      ) : categorias.length === 0 ? (
        <div className="loading">Nenhuma categoria cadastrada ainda.</div>
      ) : (
        <table className="categorias-tabela">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Tipo</th>
              <th>Cor</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {categorias.map((cat) => (
              <tr key={cat.id_categoria}>
                <td>{cat.id_categoria}</td>
                <td>{cat.nome}</td>
                <td>{cat.tipo}</td>
                <td>
                  <div
                    className="cor-preview"
                    style={{ background: cat.cor || '#555' }}
                  />
                </td>
                <td>
                  <button
                    type="button"
                    className="btn-delete"
                    onClick={() => handleDelete(cat.id_categoria)}
                  >
                    Remover
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Categorias
