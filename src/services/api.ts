// src/services/api.ts

const API_URL = 'http://localhost/financeiro-teen-api'

// ───────────────────────────────────────────────
// Tipos
// ───────────────────────────────────────────────
export type TipoTransacao = 'receita' | 'despesa'

export interface Transacao {
  id_transacao: number
  tipo: TipoTransacao
  descricao: string
  valor: number
  data: string
  categoria: string
}

export interface NovaTransacaoPayload {
  id_categoria: number
  tipo: TipoTransacao
  descricao: string
  valor: number
  data: string
}

// ───────────────────────────────────────────────
// Listar transações
// ───────────────────────────────────────────────
export async function listarTransacoes(): Promise<Transacao[]> {
  const res = await fetch(`${API_URL}/transacoes_listar.php`)
  const texto = await res.text()

  let data: any
  try {
    data = JSON.parse(texto)
  } catch {
    console.error('❌ Resposta NÃO JSON da API (LISTAR TRANSAÇÕES):', texto)
    throw new Error('A API de transações retornou algo que não é JSON')
  }

  // pode ser array direto OU objeto com campo "transacoes"
  const lista = Array.isArray(data)
    ? data
    : Array.isArray(data?.transacoes)
    ? data.transacoes
    : null

  if (!lista) {
    console.error('❌ Formato inesperado em transacoes_listar.php:', data)
    throw new Error('Formato inesperado ao listar transações')
  }

  return lista.map((t: any) => ({
    ...t,
    valor: Number(t.valor),
  }))
}

// ───────────────────────────────────────────────
// Criar transação
// ───────────────────────────────────────────────
export async function criarTransacao(payload: NovaTransacaoPayload) {
  const res = await fetch(`${API_URL}/transacoes_criar.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  const texto = await res.text()

  let data: any
  try {
    data = JSON.parse(texto)
  } catch {
    console.error('❌ Resposta NÃO JSON da API (CRIAR TRANSAÇÃO):', texto)
    throw new Error('A API de transações retornou algo inválido ao criar')
  }

  if (!res.ok || data.ok === false) {
    console.error('⚠ Erro da API ao criar transação:', data)
    throw new Error(data.erro || 'Erro ao criar transação')
  }

  return data
}

// ───────────────────────────────────────────────
// Categorias
// ───────────────────────────────────────────────

export interface Categoria {
  id_categoria: number
  nome: string
  tipo: string      // agora flexível: 'despesa', 'meta', etc
  cor: string | null
}

export async function listarCategorias(): Promise<Categoria[]> {
  const res = await fetch(`${API_URL}/categorias_listar.php`)
  const texto = await res.text()

  let data: any
  try {
    data = JSON.parse(texto)
  } catch {
    console.error('❌ Resposta NÃO JSON da API (LISTAR CATEGORIAS):', texto)
    throw new Error('A API de categorias retornou algo inválido')
  }

  if (!data.ok) {
    console.error('⚠ Erro da API ao listar categorias:', data)
    throw new Error(data.erro || 'Erro ao listar categorias')
  }

  return data.categorias as Categoria[]
}

export async function deletarCategoria(id_categoria: number) {
  const res = await fetch(`${API_URL}/categorias_deletar.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id_categoria }),
  })

  const texto = await res.text()

  let data: any
  try {
    data = JSON.parse(texto)
  } catch {
    console.error('❌ Resposta NÃO JSON da API (DELETAR CATEGORIA):', texto)
    throw new Error('A API de categorias retornou algo inválido ao deletar')
  }

  if (!res.ok || !data.ok) {
    console.error('⚠ Erro da API ao deletar categoria:', data)
    throw new Error(data.erro || 'Erro ao deletar categoria')
  }

  return data
}

// 🔹 NOVO: criar categoria
export interface NovaCategoriaPayload {
  nome: string
  tipo: string
  cor: string
}

export async function criarCategoria(payload: NovaCategoriaPayload) {
  const res = await fetch(`${API_URL}/categorias_criar.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  const texto = await res.text()

  let data: any
  try {
    data = JSON.parse(texto)
  } catch {
    console.error('❌ Resposta NÃO JSON da API (CRIAR CATEGORIA):', texto)
    throw new Error('A API de categorias retornou algo inválido ao criar')
  }

  if (!res.ok || !data.ok) {
    console.error('⚠ Erro da API ao criar categoria:', data)
    throw new Error(data.erro || 'Erro ao criar categoria')
  }

  return data
}
