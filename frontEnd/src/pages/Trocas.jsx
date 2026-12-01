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

        <div className="pilares-cards">
          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaCalendarCheck /></div>
            <h2>Até 30 dias para solicitar</h2>
            <p>
              Você tem até 30 dias corridos após o recebimento para solicitar troca de tamanho,
              numeração ou análise de defeito.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaBoxOpen /></div>
            <h2>1ª troca sem custo</h2>
            <p>
              A primeira troca de tamanho ou numeração conta com código de postagem gratuito gerado
              pelo nosso atendimento.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaShieldAlt /></div>
            <h2>Compra Garantida</h2>
            <p>
              Em caso de desistência em até 7 dias ou defeito de fabricação, garantimos a troca ou o
              estorno integral do valor.
            </p>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <h2>Passo a passo para solicitar</h2>
          <div className="passos-grid">
            <article className="passo-card">
              <span className="passo-numero">1</span>
              <h3>Chame o atendimento</h3>
              <p>Entre em contato pelo WhatsApp ou pela página de contato informando o item adquirido.</p>
            </article>
            <article className="passo-card">
              <span className="passo-numero">2</span>
              <h3>Envie os detalhes</h3>
              <p>Informe o tamanho desejado ou envie fotos caso o produto apresente alguma avaria.</p>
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
            <h2>Condições para a troca</h2>
            <ul className="lista-institucional">
              <li>A peça deve estar sem indícios de uso, lavagem ou odores.</li>
              <li>Manter etiquetas originais fixadas ao produto e embalagem preservada.</li>
              <li>Para botas e calçados, experimente em superfície limpa para não riscar o solado.</li>
            </ul>
          </section>

          <section className="bloco-conteudo-historia">
            <h2>O que separar para o atendimento</h2>
            <ul className="lista-institucional">
              <li>Nome completo ou e-mail utilizado na compra.</li>
              <li>Nome do produto e tamanho/numeração atual e desejada.</li>
              <li>Descrição rápida do motivo da troca ou devolução.</li>
            </ul>
          </section>
        </div>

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
