import { Link } from 'react-router-dom'
import { FaAward, FaHandshake, FaHorseHead, FaShieldAlt, FaTruck, FaWhatsapp } from 'react-icons/fa'
import { linkWhatsApp } from '../utils/whatsapp'
import './Institucional.css'

function Sobre() {
  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Sobre nós</h1>
          <p>
            Tradição sertaneja, qualidade em cada costura e estilo autêntico do campo para a cidade.
          </p>
        </header>

        <section className="bloco-conteudo-historia">
          <h2>Nossa história e propósito</h2>
          <p>
            A <strong>Ranch 22 Country Store</strong> nasceu da paixão verdadeira pela cultura western, pelas
            cavalgadas, pelos rodeios e pela rotina de quem valoriza peças resistentes, confortáveis e cheias
            de personalidade. Desde o primeiro dia, nosso propósito foi construir uma loja onde o cliente
            encontrasse em um único lugar o melhor da moda country masculina, feminina e acessórios, sem
            abrir mão de um atendimento próximo e transparente.
          </p>
          <p>
            Sabemos que vestir o estilo country vai muito além de seguir uma tendência passageira. Trata-se de
            carregar consigo a história do campo, o respeito pelo trabalho bem feito e o orgulho das raízes
            sertanejas. Por isso, cada bota, camisa xadrez, calça jeans, jaqueta e chapéu que entra no nosso
            catálogo passa por uma curadoria cuidadosa de materiais, modelagem e acabamento.
          </p>
          <p>
            Seja para enfrentar a lida diária na fazenda, marcar presença em festas de peão e exposições
            agropecuárias ou compor um visual marcante na cidade, a Ranch 22 seleciona peças versáteis que
            acompanham você por muitos anos com conforto e durabilidade.
          </p>
        </section>

        <div className="pilares-cards">
          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaAward /></div>
            <h2>Qualidade selecionada</h2>
            <p>
              Trabalhamos com couros bovinos legítimos, solados blaqueados, tecidos encorpados e costuras
              triplas reforçadas para garantir resistência superior em qualquer terreno ou ocasião.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaHorseHead /></div>
            <h2>Essência country</h2>
            <p>
              Peças clássicas e contemporâneas que respeitam a tradição western, com bordados exclusivos,
              cortes pensados para o uso com botas e detalhes que valorizam o visual autêntico.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaHandshake /></div>
            <h2>Atendimento próximo</h2>
            <p>
              Ajudamos você a escolher a numeração exata do calçado, o caimento ideal da camisa ou calça e a
              combinar acessórios diretamente pelo nosso WhatsApp, com atenção real do início ao fim.
            </p>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <h2>Curadoria de materiais e fabricação</h2>
          <p>
            A durabilidade de uma peça country começa na escolha da matéria-prima. Nas nossas botas e cintos,
            priorizamos couros tratados que se moldam naturalmente ao formato do pé e resistem ao atrito sem
            perder a maciez. Nas camisas e jaquetas, buscamos fibras respiráveis de algodão e denim de alta
            gramatura que oferecem proteção térmica sem limitar os movimentos.
          </p>
          <p>
            Já nos chapéus de feltro e palha, o foco está na estrutura da copa, na firmeza da aba e no
            conforto da carneira interna, garantindo proteção solar eficiente e excelente apresentação mesmo
            após longas horas de uso.
          </p>
        </section>

        <div className="grid-2-colunas">
          <section className="bloco-conteudo-historia">
            <h2>O que você encontra na Ranch 22</h2>
            <ul className="lista-institucional">
              <li><strong>Botas e calçados:</strong> modelos texanos, botinas para lida e calçados casuais com numeração completa do 34 ao 44.</li>
              <li><strong>Roupas masculinas e femininas:</strong> camisas xadrez, camisas bordadas, jaquetas em lona e jeans, além de calças corte reto e flare.</li>
              <li><strong>Chapéus e acessórios:</strong> chapéus de feltro e palha, cintos em couro legítimo, fivelas trabalhadas, bandanas, relógios e óculos.</li>
              <li><strong>Linha rancho e viagem:</strong> bolsas estruturadas, mochilas utilitárias e canecas esmaltadas feitas para cavalgadas e acampamentos.</li>
            </ul>
          </section>

          <section className="bloco-conteudo-historia">
            <h2>Nosso compromisso com você</h2>
            <ul className="lista-institucional">
              <li><FaTruck aria-hidden="true" /> <strong>Frete grátis nacional:</strong> envio gratuito para todo o Brasil em todos os pedidos da loja, sem valor mínimo.</li>
              <li><FaShieldAlt aria-hidden="true" /> <strong>Compra garantida:</strong> primeira troca de tamanho ou numeração facilitada em até 30 dias após o recebimento.</li>
              <li><FaWhatsapp aria-hidden="true" /> <strong>Suporte humano e direto:</strong> atendimento ágil pelo WhatsApp para tirar dúvidas sobre medidas, estoque e prazos antes e depois da compra.</li>
            </ul>
          </section>
        </div>

        <div className="chamada-rodape">
          <h2>Pronto para montar seu visual country?</h2>
          <p>Explore nosso catálogo completo ou fale diretamente com a equipe Ranch 22.</p>
          <div className="acoes-chamada">
            <Link className="btn-institucional-acao" to="/MASCULINO">Explorar catálogo</Link>
            <a
              className="btn-institucional-acao btn-institucional-secundario"
              href={linkWhatsApp('Olá! Gostaria de conhecer mais sobre os produtos da Ranch 22.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" /> Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Sobre
