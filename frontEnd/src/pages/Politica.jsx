import { Link } from 'react-router-dom'
import { FaDatabase, FaEnvelope, FaLock, FaUserShield, FaWhatsapp } from 'react-icons/fa'
import './Institucional.css'

function Politica() {
  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Política de Privacidade</h1>
          <p>
            Transparência sobre como os seus dados são utilizados para oferecer uma navegação segura na Ranch 22.
          </p>
        </header>

        <div className="pilares-cards">
          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaUserShield /></div>
            <h2>Dados de cadastro</h2>
            <p>
              Nome e e-mail informados no cadastro ou login são usados exclusivamente para identificar
              sua conta e liberar o acesso ao carrinho e à administração da loja.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaLock /></div>
            <h2>Proteção de senha</h2>
            <p>
              As senhas cadastradas são armazenadas com criptografia hash (SHA-256) no servidor, nunca
              em texto puro.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaDatabase /></div>
            <h2>Armazenamento local</h2>
            <p>
              Utilizamos o armazenamento local do navegador (<code>localStorage</code>) apenas para manter
              sua sessão conectada e os itens do seu carrinho salvos entre páginas.
            </p>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <h2>1. Atendimento e formulário de contato</h2>
          <p>
            Ao preencher o formulário de contato ou finalizar um pedido no carrinho, os dados informados
            são organizados em uma mensagem para abrir diretamente o seu WhatsApp com o atendimento da
            Ranch 22, sem compartilhamento com terceiros.
          </p>

          <h2>2. Links externos e serviços de terceiros</h2>
          <p>
            Ao clicar em links para WhatsApp ou redes sociais, você será direcionado para plataformas
            externas que possuem suas próprias políticas de privacidade e termos de uso.
          </p>

          <h2>3. Seus direitos sobre os dados</h2>
          <ul className="lista-institucional">
            <li>Solicitar confirmação ou consulta dos dados vinculados à sua conta.</li>
            <li>Pedir a atualização ou exclusão do seu cadastro a qualquer momento.</li>
            <li>Limpar os dados locais do navegador encerrando sua sessão em <strong>Sair da conta</strong>.</li>
          </ul>
        </section>

        <div className="chamada-rodape">
          <h2>Dúvidas sobre privacidade?</h2>
          <p>Entre em contato com a nossa equipe para solicitar informações ou remoção de dados.</p>
          <div className="acoes-chamada">
            <Link className="btn-institucional-acao" to="/CONTATO">
              <FaEnvelope aria-hidden="true" /> Acessar página de contato
            </Link>
            <Link className="btn-institucional-acao btn-institucional-secundario" to="/TROCAS">
              <FaWhatsapp aria-hidden="true" /> Ver Trocas e Devoluções
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Politica
