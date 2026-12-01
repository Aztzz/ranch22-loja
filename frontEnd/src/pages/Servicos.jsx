import { Link } from 'react-router-dom'
import {
  FaBoxOpen,
  FaGift,
  FaRulerCombined,
  FaShieldAlt,
  FaShoePrints,
  FaTruck,
  FaUndo,
  FaUserTie,
  FaWhatsapp
} from 'react-icons/fa'
import { linkWhatsApp } from '../utils/whatsapp'
import './Institucional.css'

function Servicos() {
  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Serviços e Consultoria Country</h1>
          <p>
            Muito além de vender roupas e botas: oferecemos suporte completo em medidas, conservação de
            couro, montagem de looks e entregas para todo o Brasil.
          </p>
        </header>

        <section className="bloco-conteudo-historia">
          <h2>Um atendimento pensado para quem vive o estilo western</h2>
          <p>
            Na <strong>Ranch 22 Country Store</strong>, sabemos que escolher uma bota texana, uma jaqueta
            de lona ou um chapéu de feltro pela internet envolve detalhes importantes: largura do peito do
            pé, altura do cano, corte da barra da calça para vestir sobre a bota e cuidados específicos com
            cada tipo de material.
          </p>
          <p>
            Por isso, reunimos uma série de serviços gratuitos e orientações técnicas para acompanhar você
            em todas as etapas — desde a escolha da peça perfeita antes da compra até a preservação do couro
            e do tecido anos depois do recebimento.
          </p>
        </section>

        <div className="pilares-cards">
          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaRulerCombined /></div>
            <h2>Consultoria de Medidas</h2>
            <p>
              Ficou em dúvida entre dois tamanhos de camisa, calça jeans ou numeração de bota? Medimos a peça
              na fita métrica na hora e comparamos com as suas medidas para evitar erros.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaUserTie /></div>
            <h2>Montagem de Looks para Eventos</h2>
            <p>
              Vai para um rodeio, exposição agropecuária, festa de peão ou casamento no campo? Nossa equipe
              ajuda a combinar camisa, fivela, chapéu e bota em perfeita harmonia.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaShoePrints /></div>
            <h2>Guia de Hidratação de Couro</h2>
            <p>
              Orientamos qual cera, graxa ou hidratante neutro usar em cada tipo de couro (nobuck, látego,
              bovino liso ou texturizado) para evitar rachaduras e manter o brilho natural.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaGift /></div>
            <h2>Kits e Embalagens para Presente</h2>
            <p>
              Quer presentear alguém especial? Montamos combinações de cinto, carteira, bandana, caneca ou
              chapéu com embalagem caprichada e cartão personalizado sem custo adicional.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaTruck /></div>
            <h2>Envio Seguro com Frete Grátis</h2>
            <p>
              Todos os pedidos da Ranch 22 contam com frete grátis nacional, caixas reforçadas para
              proteger chapéus e botas durante o transporte e código de rastreamento atualizado.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaUndo /></div>
            <h2>Suporte Ágil de Trocas</h2>
            <p>
              Se precisar ajustar o tamanho ou a numeração, conduzimos todo o atendimento diretamente pelo
              WhatsApp em até 30 dias, com primeira postagem reversa gratuita.
            </p>
            <Link to="/TROCAS">Ver política de trocas</Link>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <h2>Como medir corretamente antes de comprar</h2>
          <p>
            Antes de fechar o pedido, você pode conferir suas medidas em casa usando apenas uma fita
            métrica comum ou uma régua e uma folha de papel:
          </p>
          <ul className="lista-institucional">
            <li><strong>Para Botas e Calçados (34 ao 44):</strong> pise com o calcanhar encostado na parede sobre uma folha de papel, marque a ponta do dedo maior e meça a distância em centímetros. Se estiver entre dois números, fale conosco no WhatsApp para verificarmos a forma do modelo.</li>
            <li><strong>Para Camisas e Jaquetas (PP ao XG):</strong> estenda uma camisa sua que vista bem sobre uma mesa e meça a largura de axila a axila e o comprimento da gola até a barra.</li>
            <li><strong>Para Calças Jeans (34 ao 52):</strong> meça a circunferência na altura do cinto e considere que nossas modelagens bootcut e flare têm abertura de barra ideal para acomodar o cano da bota.</li>
            <li><strong>Para Chapéus:</strong> passe a fita métrica ao redor da cabeça, dois dedos acima das sobrancelhas e logo acima das orelhas, sem apertar.</li>
          </ul>
        </section>

        <section className="bloco-conteudo-historia">
          <h2>Guia completo de conservação das suas peças</h2>
          <p>
            Peças country foram feitas para durar muitos anos quando recebem os cuidados certos após o uso
            em poeira, chuva ou sol intenso:
          </p>
          <div className="tabela-institucional-wrap">
            <table className="tabela-institucional">
              <thead>
                <tr>
                  <th>Categoria</th>
                  <th>Limpeza recomendada</th>
                  <th>O que evitar</th>
                  <th>Armazenamento ideal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Botas e cintos de couro</strong></td>
                  <td>Escova macia para tirar poeira seca, pano úmido e hidratante para couro a cada 60 dias.</td>
                  <td>Nunca secar ao sol forte, perto de fogão ou usar produtos com álcool e solventes.</td>
                  <td>Local ventilado, com papel ou modelador dentro do cano para manter o formato original.</td>
                </tr>
                <tr>
                  <td><strong>Chapéus de feltro ou palha</strong></td>
                  <td>Escova de cerdas macias em movimentos circulares suaves no sentido da fibra.</td>
                  <td>Não mergulhar em água, não apertar a copa com força e não deixar no painel do carro ao sol.</td>
                  <td>Apoiar sempre com a copa para cima (aba apoiada em superfície reta) ou em suporte próprio.</td>
                </tr>
                <tr>
                  <td><strong>Camisas e jaquetas jeans</strong></td>
                  <td>Lavar do avesso com água fria e sabão neutro, enxaguando bem para não manchar.</td>
                  <td>Evitar alvejantes, secadoras quentes e ferro direto sobre bordados ou aplicações.</td>
                  <td>Secar à sombra e pendurar em cabides largos para preservar ombros e colarinho.</td>
                </tr>
                <tr>
                  <td><strong>Fivelas, relógios e acessórios</strong></td>
                  <td>Flanela seca e macia após o uso para remover suor e poeira do campo.</td>
                  <td>Evitar contato direto com perfumes, cremes e umidade prolongada.</td>
                  <td>Guardar em saquinhos de tecido ou divisórias individuais para evitar riscos.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bloco-conteudo-historia">
          <h2>Dúvidas frequentes sobre nossos serviços</h2>
          <div className="faq-lista">
            <article className="faq-item">
              <h3><FaBoxOpen aria-hidden="true" /> Como os chapéus e botas são embalados para não amassar?</h3>
              <p>
                Utilizamos caixas rígidas dimensionadas com proteção interna em papel kraft e calços laterais,
                evitando que a aba do chapéu dobre ou o couro da bota sofra pressão durante o transporte.
              </p>
            </article>
            <article className="faq-item">
              <h3><FaShieldAlt aria-hidden="true" /> Posso pedir fotos ou medidas extras de um produto específico?</h3>
              <p>
                Sim! Basta clicar no botão de WhatsApp abaixo, informar o nome da peça desejada e nossa
                equipe envia as medidas detalhadas e tira todas as suas dúvidas antes da compra.
              </p>
            </article>
          </div>
        </section>

        <div className="chamada-rodape">
          <h2>Quer ajuda personalizada agora?</h2>
          <p>Nossos consultores estão prontos para ajudar você a escolher o tamanho, o modelo e os cuidados ideais.</p>
          <div className="acoes-chamada">
            <Link className="btn-institucional-acao" to="/CONTATO">Acessar página de contato</Link>
            <a
              className="btn-institucional-acao btn-institucional-secundario"
              href={linkWhatsApp('Olá! Gostaria de uma consultoria de tamanhos e produtos na Ranch 22.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" /> Falar com consultor no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Servicos
