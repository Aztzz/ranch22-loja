import { Link, useNavigate } from 'react-router-dom'
import { converterPreco, formatarMoeda } from '../utils/moeda'

function CardProduto({ 
  id,
  imagem, 
  titulo, 
  nome,
  preco, 
  descricao, 
  categoria
}) {
  const navegar = useNavigate()
  
  const nomeExibicao = titulo || nome || 'Produto Country'
  const precoNumerico = converterPreco(preco)

  const abrirDetalhe = () => navegar(`/produto/${id}`)

  return (
    <div className="dentrodocard">
      <div className="card-imagem-container">
        <img 
          src={imagem} 
          alt={nomeExibicao} 
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null
            e.target.src = 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80'
          }}
        />
        {categoria && (
          <span className="badge-categoria-card">{categoria.toUpperCase()}</span>
        )}
      </div>

      <h2><Link className="link-detalhe-produto" to={`/produto/${id}`}>{nomeExibicao}</Link></h2>
      <p>{descricao}</p>
      <h4>{formatarMoeda(precoNumerico)}</h4>

      <button
        type="button"
        className="btn-card-comprar"
        onClick={abrirDetalhe}
        aria-label={`Ver mais sobre ${nomeExibicao}`}
      >
        Ver mais
      </button>
    </div>
  )
}

export default CardProduto
