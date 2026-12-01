import { Link } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa'
import { linkWhatsApp } from '../utils/whatsapp'
import './Institucional.css'

function Sobre() {
  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Sobre a Ranch 22</h1>
          <p>
            Nossa história, nossos valores, por que existimos e o compromisso de levar a autêntica moda
            country do campo para todo o Brasil.
          </p>
        </header>

        <section className="bloco-conteudo-historia">
          <h2>Como tudo começou: a história da Ranch 22</h2>
          <p>
            A história da <strong>Ranch 22 Country Store</strong> começou em 2018, em uma pequena sala de
            selaria e artigos campeiros no interior de Minas Gerais. Naquela época, nosso fundador, filho e
            neto de produtores rurais, sentia na pele a dificuldade de encontrar roupas e botas que realmente
            aguentassem o ritmo puxado da fazenda sem perder o corte elegante para ir a um rodeio, uma
            exposição agropecuária ou um encontro com a família na cidade.
          </p>
          <p>
            O nome <strong>Ranch 22</strong> nasceu em homenagem ao número da antiga porteira da propriedade
            onde a família se reunia aos finais de semana após a lida com o gado. O que começou com poucas
            prateleiras de botas texanas, chapéus de feltro e camisas xadrez de algodão encorpado logo ganhou
            fama na região pela honestidade no atendimento e pela resistência das peças selecionadas.
          </p>
          <p>
            Com o passar dos anos, amigos, peões, amazonas e apaixonados pelo estilo western passaram a
            pedir envios para outras cidades e estados. Foi assim que a Ranch 22 deu o salto para o ambiente
            digital, mantendo exatamente o mesmo jeito simples, próximo e respeitoso de atender que sempre
            marcou o nosso balcão físico.
          </p>

          <h2>Por que estamos aqui</h2>
          <p>
            Estamos aqui porque acreditamos que a cultura country merece muito mais do que produtos genéricos
            e descartáveis. O estilo sertanejo e western carrega trabalho duro, respeito à terra, união em
            família e orgulho das próprias raízes. Nossa missão diária é oferecer peças que honrem essa
            identidade — roupas que não descosturam na primeira cavalgada, botas cujo couro se molda ao pé
            com o tempo e acessórios que contam história.
          </p>
          <p>
            Também estamos aqui para descomplicar a compra online de moda country. Sabemos que escolher o
            tamanho certo de uma calça bootcut ou a numeração exata de uma bota texana gera dúvidas. Por isso,
            colocamos pessoas reais do outro lado da tela para orientar você passo a passo, do primeiro
            clique até a peça chegar na sua casa.
          </p>

          <h2>Nossos valores e jeito de atender</h2>
          <p>
            <strong>O que nós prezamos:</strong> prezamos pela verdade em cada descrição de produto, pelo
            respeito ao dinheiro do cliente e pela qualidade real de couros bovinos legítimos, costuras
            triplas e tecidos de alta gramatura.
          </p>
          <p>
            <strong>No que acreditamos:</strong> acreditamos que uma peça bem-feita dura anos, acompanha
            memórias importantes e passa a fazer parte da personalidade de quem a veste — seja no estribo,
            na arena ou no asfalto.
          </p>
          <p>
            <strong>Nosso jeito de atender:</strong> acreditamos no aperto de mão firme, mesmo à distância.
            Aqui não existe atendimento robótico: você fala direto com quem entende de numeração, modelagem e
            conservação country.
          </p>

          <h2>Por que comprar com a Ranch 22?</h2>
          <ul className="lista-institucional">
            <li><strong>Curadoria especializada:</strong> cada item do catálogo passa por inspeção de couro, solado, zíperes, botões e bordados.</li>
            <li><strong>Frete grátis para todo o país:</strong> todos os pedidos contam com envio gratuito e código de rastreamento do despacho à entrega.</li>
            <li><strong>Primeira troca facilitada:</strong> não serviu? Você tem até 30 dias para solicitar a troca sem complicação e sem custo na 1ª vez.</li>
            <li><strong>Estilo versátil:</strong> peças desenhadas para transitar com naturalidade entre a fazenda, o rodeio e o dia a dia urbano.</li>
          </ul>

          <h2>Nossa trajetória até aqui</h2>
          <ul className="lista-institucional">
            <li><strong>2018 — As primeiras prateleiras na porteira 22:</strong> início das atividades com foco em botas artesanais de couro bovino, chapéus tradicionais e camisas xadrez para cavalgadas regionais.</li>
            <li><strong>2021 — Expansão da linha feminina e acessórios:</strong> chegada das coleções femininas com calças flare, camisas bordadas, bolsas em couro, cintos trabalhados e joias western.</li>
            <li><strong>2024 — Atendimento digital para todo o Brasil:</strong> consolidação da loja online com suporte consultivo pelo WhatsApp e envio para os 26 estados e Distrito Federal.</li>
            <li><strong>2026 — Catálogo completo Ranch 22 Country Store:</strong> mais de 160 itens selecionados entre vestuário masculino, feminino, calçados e linha rancho, com frete grátis e plataforma renovada.</li>
          </ul>
        </section>

        <div className="chamada-rodape">
          <h2>Venha fazer parte da família Ranch 22</h2>
          <p>
            Explore nossas coleções masculina, feminina e acessórios ou converse com a nossa equipe para
            montar seu próximo visual country.
          </p>
          <div className="acoes-chamada">
            <Link className="btn-institucional-acao" to="/MASCULINO">Ver Catálogo Masculino</Link>
            <Link className="btn-institucional-acao" to="/FEMININO">Ver Catálogo Feminino</Link>
            <a
              className="btn-institucional-acao btn-institucional-secundario"
              href={linkWhatsApp('Olá! Gostaria de conhecer mais sobre a história e os produtos da Ranch 22.')}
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
