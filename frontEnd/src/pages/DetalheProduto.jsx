import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  FaCheckCircle,
  FaHeart,
  FaRegHeart,
  FaShareAlt,
  FaShieldAlt,
  FaShoppingCart,
  FaStar,
  FaStore,
  FaTruck,
  FaUndo
} from 'react-icons/fa'
import useCarrinho from '../context/useCarrinho'
import { categoriasProduto, labelTamanhoProduto, tamanhosProduto, CATEGORIAS_LOJA } from '../data/produtos'
import { converterPreco, formatarMoeda } from '../utils/moeda'
import './DetalheProduto.css'

const ROTAS_CATEGORIA = {
  botas: '/BOTAS',
  calcados: '/BOTAS',
  jaquetas: '/JAQUETAS',
  chapeus: '/CHAPEUS',
  acessorios: '/acessorios',
  masculino: '/MASCULINO',
  feminino: '/FEMININO',
  camisas: '/MASCULINO?tipo=camisas',
  calcas: '/FEMININO?tipo=calcas'
}

export default function DetalheProduto() {
  const { id } = useParams()
  const [produto, setProduto] = useState(null)
  const [aviso, setAviso] = useState('Carregando produto…')
  const [quantidade, setQuantidade] = useState(1)
  const [tamanho, setTamanho] = useState('')
  const [erroTamanho, setErroTamanho] = useState(false)
  const [adicionado, setAdicionado] = useState(false)
  const [favorito, setFavorito] = useState(false)
  const [copiado, setCopiado] = useState(false)
  const [imagemAtiva, setImagemAtiva] = useState(0)
  const { adicionarItem } = useCarrinho()
  const navegar = useNavigate()

  useEffect(() => {
    const controller = new AbortController()
    window.scrollTo(0, 0)
    async function carregar() {
      setProduto(null)
      setAviso('Carregando produto…')
      setQuantidade(1)
      setTamanho('')
      setErroTamanho(false)
      setAdicionado(false)
      setImagemAtiva(0)
      try {
        const resposta = await fetch('/api/produtos', { signal: controller.signal })
        if (!resposta.ok) throw new Error()
        const catalogo = await resposta.json()
        const item = catalogo.find(p => String(p.id) === id)
        setProduto(item)
        setAviso(item ? '' : 'Produto não encontrado.')
      } catch {
        if (controller.signal.aborted) return
        setAviso('Não foi possível carregar o produto.')
      }
    }
    carregar()
    return () => controller.abort()
  }, [id])

  if (!produto) {
    return (
      <main className="pagina-detalhe">
        <div className="detalhe-estado">
          <p role="status">{aviso}</p>
          <Link className="btn-voltar-loja" to="/">Voltar à loja</Link>
        </div>
      </main>
    )
  }

  const nome = produto.nome || produto.titulo
  const fotoReferencia = produto.imagem?.match(/^\/static\/img\/produtos\/fotos-reais\/(\d+)\.webp$/)
  const preco = converterPreco(produto.preco)
  const categoriasIds = categoriasProduto(produto)
  const categoriasNomes = categoriasIds.map(catId => {
    if (catId === 'masculino') return 'Masculino'
    if (catId === 'feminino') return 'Feminino'
    return CATEGORIAS_LOJA.find(c => c.id === catId)?.nome || catId
  })
  const categoriaPrincipalId = categoriasIds[0]
  const categoriaPrincipalNome = categoriasNomes[0] || 'Produtos'
  const departamentoPrincipal = categoriasIds.find(c => c === 'masculino' || c === 'feminino')
  const rotaCategoria = ROTAS_CATEGORIA[categoriaPrincipalId]
    || (departamentoPrincipal ? ROTAS_CATEGORIA[departamentoPrincipal] : '/')

  const tamanhos = tamanhosProduto(produto)
  const tituloTamanho = labelTamanhoProduto(produto)
  const precisaTamanho = tamanhos.length > 0
  const faltaTamanho = precisaTamanho && !tamanhos.includes(tamanho)

  const galeria = Array.isArray(produto.imagens) && produto.imagens.length > 0
    ? produto.imagens
    : produto.imagem
      ? [produto.imagem]
      : []
  const imagemAtual = galeria[imagemAtiva] || galeria[0]

  const freteGratis = preco * quantidade >= 299
  const parcela = preco / 12

  const destaques = produto.descricao
    ? produto.descricao
        .split(/(?<=[.!?])\s+|\n+/)
        .map(s => s.trim())
        .filter(Boolean)
    : []

  function adicionar(irParaCarrinho) {
    if (faltaTamanho) {
      setErroTamanho(true)
      return
    }
    setErroTamanho(false)
    adicionarItem({ ...produto, titulo: nome, tamanho }, quantidade)
    if (irParaCarrinho) {
      navegar('/carrinho')
    } else {
      setAdicionado(true)
    }
  }

  function compartilhar() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {})
    }
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2200)
  }

  return (
    <main className="pagina-detalhe">
      <div className="detalhe-topo-barra">
        <nav className="detalhe-breadcrumb" aria-label="Navegação estrutural">
          <Link to="/" className="breadcrumb-voltar">Voltar à loja</Link>
          <span className="breadcrumb-sep" aria-hidden="true">|</span>
          <Link to={rotaCategoria}>{categoriaPrincipalNome}</Link>
          <span className="breadcrumb-seta" aria-hidden="true">&gt;</span>
          <span className="breadcrumb-atual">{nome}</span>
        </nav>
        <button type="button" className="btn-compartilhar" onClick={compartilhar}>
          <FaShareAlt aria-hidden="true" />
          <span>{copiado ? 'Link copiado!' : 'Compartilhar'}</span>
        </button>
      </div>

      <div className="detalhe-card-principal">
        {/* Coluna 1: Galeria (Miniaturas + Imagem Principal) */}
        <section className="detalhe-galeria" aria-label="Galeria do produto">
          <div className="galeria-grid">
            {galeria.length > 0 && (
              <div className="galeria-miniaturas" role="list">
                {galeria.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    className={`miniatura-item ${idx === imagemAtiva ? 'ativa' : ''}`}
                    onClick={() => setImagemAtiva(idx)}
                    onMouseEnter={() => setImagemAtiva(idx)}
                    aria-label={`Ver imagem ${idx + 1} de ${nome}`}
                    aria-pressed={idx === imagemAtiva}
                  >
                    <img src={img} alt={`${nome} - miniatura ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}

            <div className="foto-detalhe">
              {imagemAtual ? (
                <img
                  src={imagemAtual}
                  alt={fotoReferencia ? `Foto de referência da categoria ${categoriasNomes.join(', ')}` : nome}
                />
              ) : (
                <span className="sem-imagem">Imagem indisponível</span>
              )}
            </div>
          </div>

          {fotoReferencia && (
            <p className="aviso-foto-ref">
              <small>
                Foto de referência. A cor e os detalhes podem variar.{' '}
                <a href={`/static/img/produtos/fotos-reais/creditos.html#foto-${fotoReferencia[1]}`}>
                  Crédito da foto
                </a>
              </small>
            </p>
          )}
        </section>

        {/* Coluna 2: Informações Centrais do Produto */}
        <section className="informacoes-detalhe" aria-label="Informações do produto">
          <div className="info-topo-linha">
            <span className="info-condicao">
              Novo <span aria-hidden="true">|</span> {categoriasNomes.join(' · ')}
            </span>
            <button
              type="button"
              className={`btn-favorito ${favorito ? 'ativo' : ''}`}
              onClick={() => setFavorito(v => !v)}
              aria-label={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              aria-pressed={favorito}
            >
              {favorito ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
            </button>
          </div>

          <h1>{nome}</h1>

          <div className="info-avaliacao" aria-label="Avaliação 4.9 de 5 estrelas">
            <span className="nota-numero">4.9</span>
            <span className="estrelas" aria-hidden="true">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </span>
            <span className="qtd-avaliacoes">(Loja Oficial Ranch 22)</span>
          </div>

          {produto.destaque && (
            <span className="badge-destaque-produto">DESTAQUE RANCH 22</span>
          )}

          <div className="bloco-preco-detalhe">
            <strong className="preco-detalhe">{formatarMoeda(preco)}</strong>
            <p className="parcelamento-detalhe">
              em <span>12x {formatarMoeda(parcela)}</span> sem juros
            </p>
            <span className="meios-pagamento-texto">
              Aceitamos Pix, cartão de crédito e boleto
            </span>
          </div>

          {precisaTamanho && (
            <div className={`bloco-tamanhos ${erroTamanho ? 'com-erro' : ''}`}>
              <div className="tamanhos-cabecalho">
                <span className="tamanhos-titulo">
                  {tituloTamanho}:{' '}
                  <strong>{tamanho || 'Selecione'}</strong>
                </span>
              </div>
              <div
                className="tamanhos-opcoes"
                role="radiogroup"
                aria-label={tituloTamanho}
              >
                {tamanhos.map(opcao => (
                  <button
                    key={opcao}
                    type="button"
                    role="radio"
                    aria-checked={tamanho === opcao}
                    className={`btn-tamanho ${tamanho === opcao ? 'ativo' : ''}`}
                    onClick={() => {
                      setTamanho(opcao)
                      setErroTamanho(false)
                      setAdicionado(false)
                    }}
                  >
                    {opcao}
                  </button>
                ))}
              </div>
              {erroTamanho && (
                <p className="erro-tamanho-msg" role="alert">
                  Escolha um tamanho antes de continuar.
                </p>
              )}
            </div>
          )}

          <div className="bloco-caracteristicas">
            <h2>O que você precisa saber sobre este produto</h2>
            <ul className="lista-caracteristicas">
              {destaques.map((linha, i) => (
                <li key={i}>{linha}</li>
              ))}
              <li>Produto selecionado com o padrão de qualidade Ranch 22.</li>
              <li>Envio seguro para todo o Brasil com código de rastreamento.</li>
            </ul>
          </div>
        </section>

        {/* Coluna 3: Caixa de Compra (Buy Box) */}
        <aside className="compra-detalhe" aria-label="Comprar produto">
          <div className="compra-frete">
            <span className="badge-frete">
              {freteGratis ? 'FRETE GRÁTIS' : 'ENVIO PARA TODO O BRASIL'}
            </span>
            <p className="frete-prazo">
              <FaTruck aria-hidden="true" />
              <span>
                {freteGratis
                  ? 'Entrega gratuita para este pedido.'
                  : 'Frete fixo padrão ou grátis acima de R$ 299,00.'}
              </span>
            </p>
            <Link to="/SERVICOS" className="link-auxiliar-compra">
              Ver formas de envio e prazos
            </Link>
          </div>

          <div className="compra-estoque">
            <strong>Estoque disponível</strong>
            <span className="estoque-sub">Pronto para envio imediato pela Ranch 22</span>
          </div>

          <div className="compra-quantidade">
            <label htmlFor="quantidade-produto">Quantidade:</label>
            <select
              id="quantidade-produto"
              value={quantidade}
              onChange={e => {
                setQuantidade(Number(e.target.value))
                setAdicionado(false)
              }}
            >
              {Array.from({ length: 10 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} {i === 0 ? 'unidade' : 'unidades'}
                </option>
              ))}
            </select>
          </div>

          <div className="compra-total">
            <span>Total</span>
            <strong>{formatarMoeda(preco * quantidade)}</strong>
          </div>

          <div className="compra-botoes">
            <button
              type="button"
              className="btn-comprar-agora"
              onClick={() => adicionar(true)}
            >
              Comprar agora
            </button>
            <button
              type="button"
              className="btn-adicionar-carrinho"
              onClick={() => adicionar(false)}
            >
              <FaShoppingCart aria-hidden="true" />
              <span>Adicionar ao carrinho</span>
            </button>
          </div>

          {adicionado && (
            <div className="compra-feedback" role="status">
              <FaCheckCircle aria-hidden="true" />
              <span>
                Adicionado ao carrinho! <Link to="/carrinho">Ver carrinho</Link>
              </span>
            </div>
          )}

          <div className="compra-loja-info">
            <div className="loja-selos">
              <FaStore aria-hidden="true" />
              <div>
                <strong>Loja oficial Ranch 22</strong>
                <span>Tradição country em cada detalhe</span>
              </div>
            </div>

            <ul className="compra-garantias">
              <li>
                <FaUndo aria-hidden="true" />
                <span>
                  <Link to="/TROCAS">Devolução grátis.</Link> Você tem 30 dias a partir da data de recebimento.
                </span>
              </li>
              <li>
                <FaShieldAlt aria-hidden="true" />
                <span>
                  <strong>Compra Garantida.</strong> Receba o produto que está esperando ou devolvemos o seu dinheiro.
                </span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  )
}
