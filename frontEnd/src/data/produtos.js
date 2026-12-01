export const CATEGORIAS_LOJA = [
  { id: 'todos', nome: 'Todas as Peças' },
  { id: 'camisas', nome: 'Camisas' },
  { id: 'botas', nome: 'Botas' },
  { id: 'calcados', nome: 'Calçados' },
  { id: 'jaquetas', nome: 'Jaquetas' },
  { id: 'calcas', nome: 'Calças' },
  { id: 'chapeus', nome: 'Chapéus' },
  { id: 'acessorios', nome: 'Acessórios' },
  { id: 'outros', nome: 'Outros' }
]

export function normalizarCategoria(valor) {
  return String(valor || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export function categoriasProduto(produto) {
  const brutas = Array.isArray(produto?.categorias) && produto.categorias.length > 0
    ? produto.categorias
    : [produto?.categoria]
  return [...new Set(brutas.map(normalizarCategoria).filter(Boolean))]
}

export function tamanhosProduto(produto) {
  if (Array.isArray(produto?.tamanhos) && produto.tamanhos.length > 0) {
    return produto.tamanhos
  }
  const categorias = categoriasProduto(produto)
  if (categorias.some(c => ['botas', 'calcados', 'calçados'].includes(c))) {
    return ['34', '35', '36', '37', '38', '39', '40', '41', '42', '43', '44']
  }
  if (categorias.includes('calcas')) return ['34', '36', '38', '40', '42', '44', '46', '48', '50', '52']
  if (categorias.some(c => ['camisas', 'jaquetas', 'roupas', 'camisetas', 'blusas', 'coletes'].includes(c))) {
    return ['PP', 'P', 'M', 'G', 'GG', 'XG']
  }
  return []
}

export function labelTamanhoProduto(produto) {
  const categorias = categoriasProduto(produto)
  if (categorias.some(c => ['botas', 'calcados', 'calçados'].includes(c))) {
    return 'Numeração do calçado'
  }
  if (categorias.includes('calcas')) {
    return 'Tamanho (Numeração)'
  }
  return 'Tamanho'
}
