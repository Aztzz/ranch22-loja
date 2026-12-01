import { Link } from 'react-router-dom'
import { FaBoxOpen, FaCalendarCheck, FaExchangeAlt, FaShieldAlt, FaWhatsapp } from 'react-icons/fa'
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
            Política completa, transparente e sem burocracia para você comprar roupas, botas e acessórios
            com total tranquilidade.
          </p>
        </header>

        <section className="bloco-conteudo-historia">
          <h2>Compromisso de satisfação Ranch 22</h2>
          <p>
            Sabemos que comprar roupas, calças jeans, botas texanas e chapéus pela internet pede confiança.
            Mesmo com todo o cuidado na descrição e nas orientações de medidas, pode acontecer de uma numeração
            ficar justa, uma camisa pedir um tamanho maior ou você simplesmente mudar de ideia ao receber o
            produto em casa.
          </p>
          <p>
            Por isso, a <strong>Ranch 22 Country Store</strong> mantém uma política de trocas e devoluções
            clara, justa e totalmente alinhada ao Código de Defesa do Consumidor (CDC). Todo o processo é
            acompanhado diretamente por nossa equipe no WhatsApp, sem robôs nem formulários complicados.
          </p>
        </section>

        <div className="pilares-cards">
          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaCalendarCheck /></div>
            <h2>Até 30 dias para trocar</h2>
            <p>
              Você tem até 30 dias corridos, contados a partir da data de entrega no seu endereço, para
              solicitar a troca por outro tamanho, numeração ou modelo disponível em catálogo.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaBoxOpen /></div>
            <h2>1ª troca gratuita</h2>
            <p>
              Na primeira solicitação de troca do pedido, a Ranch 22 custeia o frete de retorno gerando uma
              etiqueta de postagem reversa gratuita nos Correios.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaShieldAlt /></div>
            <h2>Arrependimento em 7 dias</h2>
            <p>
              Caso desista da compra dentro de 7 dias corridos após o recebimento, garantimos a devolução
              integral do valor pago sem qualquer penalidade.
            </p>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <h2>Passo a passo para solicitar sua troca ou devolução</h2>
          <p>
            O procedimento foi desenhado para ser simples e rápido. Siga as quatro etapas abaixo:
          </p>
          <div className="passos-grid">
            <article className="passo-card">
              <span className="passo-numero">1</span>
              <h3>Chame o atendimento</h3>
              <p>Entre em contato pelo WhatsApp ou pela página de contato informando o item adquirido e seu nome.</p>
            </article>
            <article className="passo-card">
              <span className="passo-numero">2</span>
              <h3>Envie os detalhes</h3>
              <p>Informe o tamanho/numeração desejado ou envie fotos nítidas caso exista defeito ou avaria.</p>
            </article>
            <article className="passo-card">
              <span className="passo-numero">3</span>
              <h3>Poste nos Correios</h3>
              <p>Apresente o código de postagem reversa enviado por nós na agência mais próxima, com a peça embalada.</p>
            </article>
            <article className="passo-card">
              <span className="passo-numero">4</span>
              <h3>Receba ou seja reembolsado</h3>
              <p>Após a conferência em até 2 dias úteis, enviamos a nova peça ou efetuamos o estorno completo.</p>
            </article>
          </div>
        </section>

        <section className="bloco-conteudo-historia">
          <h2>Regras específicas por tipo de produto</h2>
          <div className="tabela-institucional-wrap">
            <table className="tabela-institucional">
              <thead>
                <tr>
                  <th>Categoria</th>
                  <th>Cuidados na prova em casa</th>
                  <th>Condição aceita para troca</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Botas e Calçados</strong></td>
                  <td>Experimente sobre tapete ou piso limpo e liso para não riscar ou sujar o solado.</td>
                  <td>Solado intacto, couro sem vincos de caminhada externa e caixa original preservada.</td>
                </tr>
                <tr>
                  <td><strong>Camisas, Jaquetas e Calças</strong></td>
                  <td>Prove com cuidado evitando contato com perfumes fortes, maquiagem ou desodorante.</td>
                  <td>Sem sinais de uso ou lavagem, sem ajustes de costura e com etiquetas originais fixadas.</td>
                </tr>
                <tr>
                  <td><strong>Chapéus e Acessórios</strong></td>
                  <td>Experimente segurando pela aba com as mãos limpas, sem forçar ou dobrar a copa.</td>
                  <td>Estrutura íntegra, sem amassados, riscos em fivelas ou marcas de suor na carneira.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className="grid-2-colunas">
          <section className="bloco-conteudo-historia">
            <h2>Garantia por defeito de fabricação</h2>
            <p>
              Todos os produtos da Ranch 22 possuem garantia legal de <strong>90 dias</strong> contra
              defeitos de fabricação (como descolamento de solado, falhas em zíperes, costuras soltas antes
              do uso ou defeitos em fivelas e ferragens).
            </p>
            <p>
              Identificando qualquer problema, envie duas ou três fotos claras do detalhe pelo WhatsApp. Se
              constatada a falha de fabricação, substituímos a peça por uma nova sem nenhum custo ou
              devolvemos 100% do valor pago.
            </p>
          </section>

          <section className="bloco-conteudo-historia">
            <h2>Prazos de conferência e estorno</h2>
            <ul className="lista-institucional">
              <li><strong>Conferência no recebimento:</strong> até 2 dias úteis após a chegada do pacote na loja.</li>
              <li><strong>Envio de nova numeração:</strong> despacho imediato após aprovação, com frete grátis e novo rastreamento.</li>
              <li><strong>Reembolso via Pix:</strong> devolução na mesma chave ou conta de origem em até 24 horas úteis após a conferência.</li>
              <li><strong>Reembolso no Cartão de Crédito:</strong> solicitação de estorno feita imediatamente junto à operadora, aparecendo em até 1 ou 2 faturas conforme a data de fechamento.</li>
            </ul>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <h2>Perguntas frequentes sobre trocas</h2>
          <div className="faq-lista">
            <article className="faq-item">
              <h3><FaExchangeAlt aria-hidden="true" /> E se o tamanho que eu quero estiver esgotado?</h3>
              <p>
                Caso a numeração desejada não esteja disponível no momento da troca, você pode escolher outro
                modelo de mesmo valor, usar o crédito com diferença de valor ou solicitar o reembolso total.
              </p>
            </article>
            <article className="faq-item">
              <h3>Posso trocar um produto que recebi de presente?</h3>
              <p>
                Sim! Basta informar o nome completo ou e-mail da pessoa que realizou a compra na Ranch 22 para
                localizarmos o pedido e emitirmos o código de troca normalmente.
              </p>
            </article>
          </div>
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
