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
          <h2>Nossa história</h2>
          <p>
            A <strong>Ranch 22 Country Store</strong> nasceu da paixão pela cultura western e pelo dia a dia
            de quem valoriza peças resistentes, confortáveis e cheias de identidade. Desde o início,
            nosso objetivo foi reunir em um só lugar o melhor da moda country masculina, feminina e acessórios.
          </p>
          <p>
            Cada bota, camisa xadrez, calça jeans, jaqueta e chapéu do nosso catálogo é selecionado
            pensando tanto em quem enfrenta a lida no campo e os rodeios quanto em quem leva o estilo
            country para a rotina urbana.
          </p>
        </section>

        <div className="pilares-cards">
          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaAward /></div>
            <h2>Qualidade selecionada</h2>
            <p>
              Trabalhamos com couros legítimos, tecidos encorpados e acabamentos reforçados para
              garantir durabilidade em qualquer ocasião.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaHorseHead /></div>
            <h2>Essência country</h2>
            <p>
              Peças clássicas e modernas que respeitam a tradição western, com modelagens pensadas
              para conforto e presença.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaHandshake /></div>
            <h2>Atendimento próximo</h2>
            <p>
              Ajudamos você a escolher a numeração, o tamanho ideal e a combinar cada peça diretamente
              pelo nosso WhatsApp.
            </p>
          </section>
        </div>

        <div className="grid-2-colunas">
          <section className="bloco-conteudo-historia">
            <h2>O que você encontra na Ranch 22</h2>
            <ul className="lista-institucional">
              <li><strong>Botas e calçados:</strong> texanas, botinas e calçados casuais do 34 ao 44.</li>
              <li><strong>Roupas masculinas e femininas:</strong> camisas xadrez, jaquetas, calças jeans e sarja.</li>
              <li><strong>Chapéus e acessórios:</strong> feltro, palha, cintos em couro, fivelas, bandanas e relógios.</li>
              <li><strong>Linha rancho:</strong> bolsas, mochilas e canecas esmaltadas para cavalgadas e viagens.</li>
            </ul>
          </section>

          <section className="bloco-conteudo-historia">
            <h2>Nosso compromisso com você</h2>
            <ul className="lista-institucional">
              <li><FaTruck aria-hidden="true" /> <strong>Frete grátis:</strong> envio gratuito para todo o Brasil em todos os pedidos.</li>
              <li><FaShieldAlt aria-hidden="true" /> <strong>Compra garantida:</strong> 1ª troca facilitada em até 30 dias após o recebimento.</li>
              <li><FaWhatsapp aria-hidden="true" /> <strong>Suporte direto:</strong> atendimento rápido sem robôs para tirar dúvidas antes e depois da compra.</li>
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
