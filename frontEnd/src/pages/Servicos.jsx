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

        <section className="bloco-conteudo-historia">
          <h2>Como cuidamos da sua experiência</h2>
          <p>
            Comprar vestuário e calçados pela internet exige confiança e informação clara. Na Ranch 22, o
            nosso trabalho não termina quando você adiciona uma peça ao carrinho: oferecemos atendimento
            consultivo antes, durante e depois da compra para garantir que você receba exatamente o que
            espera, no tamanho certo e com todas as orientações para preservar seus produtos por anos.
          </p>
          <p>
            Abaixo você confere todos os serviços gratuitos disponíveis para clientes da loja, além do
            nosso guia prático de conservação para couro, feltro, palha e jeans.
          </p>
        </section>

        <div className="pilares-cards-4">
          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaRulerCombined /></div>
            <h2>Consultoria de medidas</h2>
            <p>
              Ficou na dúvida entre dois tamanhos de camisa, calça ou numeração de bota? Nossa equipe
              compara as medidas reais da peça para indicar o caimento exato para o seu biotipo.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaShieldAlt /></div>
            <h2>Cuidados e conservação</h2>
            <p>
              Receba recomendações práticas para hidratar couro legítimo, evitar ressecamento do solado,
              limpar chapéus de feltro e preservar bordados e lavagens especiais do jeans.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaTruck /></div>
            <h2>Envio com frete grátis</h2>
            <p>
              Todos os pedidos contam com frete grátis para qualquer região do Brasil, embalagem reforçada
              e código de rastreamento enviado assim que a encomenda é despachada.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaUndo /></div>
            <h2>Trocas e devoluções</h2>
            <p>
              Se a peça não serviu como esperado, orientamos todo o processo de troca em até 30 dias
              corridos, com primeira postagem gratuita e acompanhamento direto no WhatsApp.
            </p>
            <Link to="/TROCAS">Ver regras de troca</Link>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <h2>Orientação para escolha de tamanhos e numeração</h2>
          <p>
            Cada categoria da moda country possui particularidades de modelagem. As <strong>botas texanas e
            botinas de couro</strong> tendem a ceder levemente nas laterais após os primeiros dias de uso;
            por isso, recomendamos escolher sua numeração habitual de calçado fechado. Caso tenha o peito
            do pé mais alto ou prefira usar com meias grossas de montaria, nossa equipe pode verificar a
            forma específica do modelo antes do envio.
          </p>
          <p>
            Nas <strong>calças jeans country</strong> (numeração 34 ao 52), o corte é pensado para vestir
            confortavelmente sobre o cano da bota, mantendo a barra alinhada sem apertar a panturrilha.
            Já as <strong>camisas e jaquetas</strong> (PP ao XG) contam com ombros estruturados e mangas no
            comprimento ideal para não subir ao levantar os braços.
          </p>
        </section>

        <section className="bloco-conteudo-historia">
          <h2>Guia rápido de conservação das peças</h2>
          <p>
            Seguindo cuidados simples após o uso, suas peças mantêm a aparência de novas e a resistência
            estrutural por muito mais tempo:
          </p>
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
                  <td>Pano levemente úmido após retirar a poeira e hidratante próprio para couro natural a cada 60 dias.</td>
                  <td>Local arejado, longe do sol direto ou umidade excessiva, mantendo o cano preenchido para não dobrar.</td>
                </tr>
                <tr>
                  <td><strong>Chapéus de feltro ou palha</strong></td>
                  <td>Escova de cerdas macias em movimentos circulares suaves no sentido da fibra, nunca mergulhar em água.</td>
                  <td>Apoiar sempre com a copa voltada para cima ou utilizar suporte próprio para não deformar a aba.</td>
                </tr>
                <tr>
                  <td><strong>Camisas e jaquetas jeans</strong></td>
                  <td>Lavar do avesso com água fria e sabão neutro, evitando alvejantes e secadoras de alta temperatura.</td>
                  <td>Secar à sombra e pendurar em cabides largos para preservar o alinhamento da gola e dos ombros.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bloco-conteudo-historia">
          <h2>Prazos de despacho, entrega e suporte</h2>
          <ul className="lista-institucional">
            <li><strong>Atendimento online:</strong> Segunda a Sexta das 08h às 18h, e Sábado das 09h às 13h, com respostas rápidas pelo WhatsApp e e-mail.</li>
            <li><strong>Conferência e despacho:</strong> Todos os itens passam por inspeção visual de costura, zíperes e solado antes da postagem em até 1 dia útil após a confirmação do pedido.</li>
            <li><strong>Prazo estimado de entrega:</strong> De 3 a 7 dias úteis para capitais e regiões metropolitanas, podendo variar conforme o CEP de destino.</li>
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
