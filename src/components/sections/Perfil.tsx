// src/components/sections/Perfil.tsx
import { useState } from 'react'
import '../../css/Perfil.css'
import { useProfile } from '../../context/ProfileContext'

const Perfil = () => {
  const { profile, updateProfile } = useProfile()
  const [local, setLocal] = useState(profile)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setLocal((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateProfile(local)
  }

  return (
    <div className="perfil-root">
      <div className="perfil-header">
        <h1>Perfil financeiro</h1>
        <span className="perfil-subtitle">
          Ajuste suas informações básicas. Depois podemos usar esses dados em
          metas, receitas e relatórios.
        </span>
      </div>

      <form className="perfil-grid" onSubmit={handleSubmit}>
        <div className="perfil-card">
          <h2>Dados pessoais</h2>
          <label>
            Nome
            <input
              name="nome"
              value={local.nome}
              onChange={handleChange}
            />
          </label>
          <label>
            Email
            <input
              name="email"
              value={local.email}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="perfil-card">
          <h2>Renda</h2>
          <label>
            Salário mensal (R$)
            <input
              name="salarioMensal"
              value={local.salarioMensal}
              onChange={handleChange}
            />
          </label>
          <label>
            Outras receitas fixas (R$)
            <input
              name="outrasReceitas"
              value={local.outrasReceitas}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="perfil-card">
          <h2>Metas principais</h2>
          <label>
            Meta de reserva (R$)
            <input
              name="metaReserva"
              value={local.metaReserva}
              onChange={handleChange}
            />
          </label>
          <label>
            Meta de investimento mensal (R$)
            <input
              name="metaInvestimentoMensal"
              value={local.metaInvestimentoMensal}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="perfil-actions">
          <button type="submit" className="perfil-save-btn">
            Salvar perfil
          </button>
        </div>
      </form>
    </div>
  )
}

export default Perfil
