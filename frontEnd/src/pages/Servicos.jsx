import { Link } from 'react-router-dom'
import { FaRulerCombined, FaShieldAlt, FaTruck, FaUndo, FaWhatsapp } from 'react-icons/fa'
import { linkWhatsApp } from '../utils/whatsapp'
import './Institucional.css'

function Servicos() {
  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Serviços e Atendimento</h1>
          <p>
            Orientação personalizada para escolher medidas, conservar suas peças e acompanhar entregas e trocas.
          </p>
        </header>

        <div className="pilares-cards-4">
          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaRulerCombined /></div>
            <h2>Consultoria de medidas</h2>
            <p>
              Ficou na dúvida entre dois tamanhos de camisa, calça ou numeração de bota? Nossa equipe
              ajuda a escolher o caimento exato.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaShieldAlt /></div>
            <h2>Cuidados e conservação</h2>
            <p>
              Receba recomendações práticas para hidratar couro legítimo, limpar chapéus de feltro e
              preservar bordados e jeans.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaTruck /></div>
            <h2>Envio com frete grátis</h2>
            <p>
              Todos os pedidos contam com frete grátis e envio protegido com código de rastreamento para
              todo o território nacional.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaUndo /></div>
            <h2>Trocas e devoluções</h2>
            <p>
              Se a peça não serviu como esperado, orientamos todo o processo de troca em até 30 dias.
            </p>
            <Link to="/TROCAS">Ver regras de troca</Link>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <h2>Guia rápido de conservação das peças</h2>
          <div className="tabela-institucional-wrap">
            <table className="tabela-institucional">
              <thead>
                <tr>
                  <th>Categoria</th>
                  <th>Como limpar</th>
                  <th>Armazenamento ideal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Botas e cintos de couro</strong></td>
                  <td>Pano levemente úmido e hidratante próprio para couro natural.</td>
                  <td>Local arejado, longe do sol direto e com enchimento no cano.</td>
                </tr>
                <tr>
                  <td><strong>Chapéus de feltro ou palha</strong></td>
                  <td>Escova de cerdas macias no sentido da fibra, sem molhar.</td>
                  <td>Apoiar com a copa para cima ou em suporte próprio para chapéus.</td>
                </tr>
                <tr>
                  <td><strong>Camisas e jaquetas jeans</strong></td>
                  <td>Lavar do avesso com sabão neutro e secar à sombra.</td>
                  <td>Pendurar em cabides largos para manter o formato dos ombros.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bloco-conteudo-historia">
          <h2>Prazos e horários de suporte</h2>
          <ul className="lista-institucional">
            <li><strong>Atendimento online:</strong> Segunda a Sexta das 08h às 18h, e Sábado das 09h às 13h.</li>
            <li><strong>Separação do pedido:</strong> Despacho em até 1 dia útil após a confirmação pelo WhatsApp.</li>
            <li><strong>Prazo estimado de entrega:</strong> 3 a 7 dias úteis conforme a sua região.</li>
          </ul>
        </section>

        <div className="chamada-rodape">
          <h2>Precisa de ajuda com seu pedido?</h2>
          <p>Fale com um consultor da Ranch 22 e tire suas dúvidas na hora.</p>
          <div className="acoes-chamada">
            <Link className="btn-institucional-acao" to="/CONTATO">Página de contato</Link>
            <a
              className="btn-institucional-acao btn-institucional-secundario"
              href={linkWhatsApp('Olá! Gostaria de ajuda para escolher um produto na Ranch 22.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" /> Chamar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Servicos
