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
            Transparência completa sobre como seus dados são coletados, armazenados e protegidos durante a sua navegação na Ranch 22.
          </p>
        </header>

        <section className="bloco-conteudo-historia">
          <h2>Compromisso com a sua privacidade</h2>
          <p>
            A <strong>Ranch 22 Country Store</strong> respeita a privacidade de todos os visitantes, clientes
            e administradores que acessam a nossa plataforma. Esta Política de Privacidade explica de maneira
            clara e acessível quais informações são solicitadas durante o uso do site, para qual finalidade
            elas são tratadas e quais controles você possui sobre os seus próprios dados, em alinhamento com
            os princípios da Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
          </p>
          <p>
            Coletamos apenas o estritamente necessário para que você possa criar sua conta, acessar o
            carrinho de compras, escolher tamanhos e finalizar atendimentos pelo WhatsApp de forma prática
            e segura.
          </p>
        </section>

        <div className="pilares-cards">
          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaUserShield /></div>
            <h2>Dados de cadastro</h2>
            <p>
              Nome completo e e-mail informados nas telas de cadastro e login são usados exclusivamente
              para identificar sua conta, personalizar saudações e liberar o acesso ao carrinho e às
              funcionalidades da loja.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaLock /></div>
            <h2>Proteção de senha</h2>
            <p>
              Todas as senhas cadastradas são convertidas em código criptográfico (hash SHA-256) antes de
              serem gravadas no servidor. Nenhuma senha é armazenada ou exibida em texto simples.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaDatabase /></div>
            <h2>Armazenamento local</h2>
            <p>
              Utilizamos o armazenamento local do navegador (<code>localStorage</code>) apenas para manter
              sua sessão ativa e preservar os itens e tamanhos adicionados ao carrinho enquanto você navega.
            </p>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <h2>1. Quais informações coletamos e por quê</h2>
          <p>
            Durante a sua experiência na Ranch 22, tratamos apenas duas categorias de informações:
          </p>
          <ul className="lista-institucional">
            <li><strong>Dados fornecidos voluntariamente no cadastro:</strong> nome, endereço de e-mail e senha (armazenada em formato hash), necessários para criar seu acesso e distinguir contas de clientes e administradores.</li>
            <li><strong>Dados de navegação da sessão no dispositivo:</strong> registro local do usuário conectado (<code>usuario_ranch22</code>) e lista de itens selecionados no carrinho (<code>ranch22_carrinho</code>), permitindo que você navegue pelas categorias sem perder suas escolhas.</li>
          </ul>

          <h2>2. Finalização de pedidos e formulário de contato</h2>
          <p>
            Quando você clica em <strong>Finalizar pelo WhatsApp</strong> no carrinho ou envia uma dúvida
            pela página de contato, o sistema reúne apenas o resumo dos itens, quantidades, tamanhos e o
            texto escrito por você para abrir uma conversa direta com a equipe Ranch 22 no WhatsApp. Não
            vendemos, alugamos nem compartilhamos seus dados de contato com terceiros ou listas de marketing.
          </p>

          <h2>3. Retenção e armazenamento das informações</h2>
          <p>
            Os dados cadastrais da conta permanecem armazenados enquanto o seu cadastro estiver ativo no
            sistema da loja. Já os dados locais salvos no navegador ficam sob o seu controle direto: ao
            clicar em <strong>Sair da conta</strong> ou limpar os dados do navegador, a sessão é removida
            imediatamente do dispositivo.
          </p>

          <h2>4. Links externos e serviços de terceiros</h2>
          <p>
            Nosso site contém links de direcionamento para plataformas externas, como o WhatsApp para
            atendimento e perfis oficiais em redes sociais. Ao acessar esses serviços, você passa a estar
            sujeito às políticas de privacidade e termos de uso das respectivas plataformas. Recomendamos a
            leitura desses documentos sempre que interagir fora do domínio da Ranch 22.
          </p>

          <h2>5. Seus direitos como titular dos dados</h2>
          <p>
            A qualquer momento, você pode exercer seus direitos de privacidade entrando em contato conosco:
          </p>
          <ul className="lista-institucional">
            <li><strong>Confirmação e acesso:</strong> solicitar confirmação sobre a existência de cadastro e consultar os dados vinculados ao seu e-mail.</li>
            <li><strong>Correção e atualização:</strong> pedir a retificação de nome ou informações cadastrais incompletas ou desatualizadas.</li>
            <li><strong>Exclusão da conta:</strong> solicitar a remoção definitiva do seu registro de usuário da base da loja.</li>
            <li><strong>Encerramento local:</strong> desconectar sua conta e limpar a sessão no dispositivo usando o botão <strong>Sair da conta</strong>.</li>
          </ul>

          <h2>6. Atualizações desta política</h2>
          <p>
            Esta Política de Privacidade pode ser atualizada periodicamente para refletir melhorias na
            plataforma ou adequações legais. Sempre que houver alterações relevantes, a versão mais recente
            estará disponível publicamente nesta página.
          </p>
        </section>

        <div className="chamada-rodape">
          <h2>Dúvidas sobre privacidade ou seus dados?</h2>
          <p>Entre em contato com a nossa equipe para solicitar informações, correções ou remoção de cadastro.</p>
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
