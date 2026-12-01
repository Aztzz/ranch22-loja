import { Link } from 'react-router-dom'
import { FaBoxOpen, FaCalendarCheck, FaShieldAlt, FaWhatsapp } from 'react-icons/fa'
import { linkWhatsApp } from '../utils/whatsapp'
import './Institucional.css'

function Trocas() {
  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Trocas e Devoluções</h1>
          <p>
            Transparência e agilidade para você trocar o tamanho, numeração ou devolver sua compra sem complicações.
          </p>
        </header>

        <section className="bloco-conteudo-historia">
          <h2>Nossa política de tranquilidade</h2>
          <p>
            Queremos que você tenha total segurança ao comprar roupas, botas, calçados e acessórios na
            <strong> Ranch 22 Country Store</strong>. Caso o tamanho não tenha ficado como você esperava,
            a numeração do calçado precise de ajuste ou você simplesmente decida exercer o seu direito de
            arrependimento, garantimos um processo claro, respeitoso e em conformidade com o Código de
            Defesa do Consumidor.
          </p>
          <p>
            Todo o acompanhamento é feito diretamente pelo nosso atendimento humano via WhatsApp ou e-mail,
            sem formulários intermináveis ou burocracias desnecessárias.
          </p>
        </section>

        <div className="pilares-cards">
          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaCalendarCheck /></div>
            <h2>Até 30 dias para trocar</h2>
            <p>
              Você conta com até 30 dias corridos após a data de recebimento para solicitar a troca por
              outro tamanho, numeração ou modelo disponível em estoque.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaBoxOpen /></div>
            <h2>1ª troca sem custo</h2>
            <p>
              Na sua primeira troca de tamanho ou numeração do pedido, a Ranch 22 disponibiliza o código
              de postagem reversa gratuitamente para você enviar a peça pelos Correios.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaShieldAlt /></div>
            <h2>Arrependimento e garantia</h2>
            <p>
              Para devolução por desistência em até 7 dias corridos após a entrega ou em casos de defeito
              de fabricação, você recebe o estorno integral do valor pago.
            </p>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <h2>Passo a passo para solicitar sua troca ou devolução</h2>
          <p>
            Siga as quatro etapas abaixo para que possamos liberar o seu código de postagem e agilizar o
            atendimento:
          </p>
          <div className="passos-grid">
            <article className="passo-card">
              <span className="passo-numero">1</span>
              <h3>Chame o atendimento</h3>
              <p>Entre em contato pelo WhatsApp ou pela página de contato informando o item adquirido.</p>
            </article>
            <article className="passo-card">
              <span className="passo-numero">2</span>
              <h3>Envie os detalhes</h3>
              <p>Informe o tamanho desejado ou envie fotos nítidas caso o produto apresente alguma avaria.</p>
            </article>
            <article className="passo-card">
              <span className="passo-numero">3</span>
              <h3>Poste o produto</h3>
              <p>Utilize o código de autorização enviado pela equipe na agência dos Correios mais próxima.</p>
            </article>
            <article className="passo-card">
              <span className="passo-numero">4</span>
              <h3>Receba a nova peça</h3>
              <p>Assim que a conferência for concluída, enviamos a nova numeração ou realizamos o estorno.</p>
            </article>
          </div>
        </section>

        <div className="grid-2-colunas">
          <section className="bloco-conteudo-historia">
            <h2>Condições gerais da peça</h2>
            <ul className="lista-institucional">
              <li>A peça deve estar sem indícios de uso, lavagem, ajustes de costura ou odores.</li>
              <li>Manter todas as etiquetas originais fixadas ao produto e, sempre que possível, a embalagem original intacta.</li>
              <li>Para botas e calçados, recomendamos experimentar em pisos limpos ou sobre tapetes para não riscar o solado durante a prova.</li>
              <li>Produtos devolvidos fora dessas condições ou após o prazo legal poderão ser reenviados ao remetente após análise.</li>
            </ul>
          </section>

          <section className="bloco-conteudo-historia">
            <h2>O que separar antes de chamar</h2>
            <ul className="lista-institucional">
              <li>Nome completo ou e-mail utilizado no momento da compra na loja.</li>
              <li>Nome exato do produto, tamanho ou numeração atual e qual opção deseja receber em troca.</li>
              <li>Breve descrição do motivo da troca ou devolução e, em caso de defeito, duas ou três fotos bem iluminadas do detalhe encontrado.</li>
            </ul>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <h2>Prazos de análise e estorno</h2>
          <p>
            Assim que o pacote chega ao nosso centro de conferência, realizamos a verificação das condições
            da peça em até <strong>2 dias úteis</strong>. Se você optar por uma nova numeração ou outro item,
            o despacho é feito imediatamente com código de rastreamento atualizado.
          </p>
          <p>
            No caso de devolução com reembolso, compras realizadas via Pix têm o valor devolvido em até 24
            horas úteis após a aprovação da conferência, e pagamentos no cartão de crédito seguem o prazo de
            estorno da administradora do cartão na fatura vigente ou subsequente.
          </p>
        </section>

        <div className="chamada-rodape">
          <h2>Precisa solicitar uma troca agora?</h2>
          <p>Nossa equipe atende você diretamente para resolver o mais rápido possível.</p>
          <div className="acoes-chamada">
            <Link className="btn-institucional-acao" to="/CONTATO">Abrir página de contato</Link>
            <a
              className="btn-institucional-acao btn-institucional-secundario"
              href={linkWhatsApp('Olá! Gostaria de solicitar uma troca ou devolução na Ranch 22.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" /> Solicitar pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Trocas
