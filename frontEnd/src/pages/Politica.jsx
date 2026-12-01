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
            Documento completo e detalhado sobre coleta, tratamento, proteção e direitos relativos aos seus
            dados pessoais durante o uso da plataforma Ranch 22.
          </p>
        </header>

        <div className="pilares-cards">
          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaUserShield /></div>
            <h2>Finalidade clara</h2>
            <p>
              Coletamos apenas o necessário para identificar sua conta, manter seu carrinho salvo e atender
              seus pedidos com segurança.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaLock /></div>
            <h2>Senhas protegidas</h2>
            <p>
              Todas as senhas são convertidas em hash criptográfico SHA-256 antes do armazenamento, nunca
              ficando visíveis em texto aberto.
            </p>
          </section>

          <section className="card-pilar">
            <div className="icone-card-inst" aria-hidden="true"><FaDatabase /></div>
            <h2>Controle no navegador</h2>
            <p>
              Sessão e carrinho ficam sob seu controle no navegador e podem ser apagados a qualquer momento
              ao sair da conta.
            </p>
          </section>
        </div>

        <section className="bloco-conteudo-historia">
          <article className="topico-politica">
            <h2>1. Introdução, Abrangência e Aceitação</h2>
            <p>
              A <strong>Ranch 22 Country Store</strong> valoriza profundamente a privacidade, a transparência e
              a proteção dos dados pessoais de todos os seus clientes, visitantes e administradores. Esta
              Política de Privacidade tem como objetivo esclarecer, de forma simples, objetiva e completa, como
              as informações são coletadas, utilizadas, armazenadas, protegidas e eventualmente eliminadas ao
              longo da sua navegação em nosso site.
            </p>
            <p>
              Este documento foi elaborado em conformidade com os princípios e obrigações previstos na
              <strong> Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018)</strong>, no Marco
              Civil da Internet (Lei nº 12.965/2014) e no Código de Defesa do Consumidor. Ao navegar pelas
              páginas da loja, criar uma conta de acesso, adicionar itens ao carrinho ou utilizar nossos
              canais de atendimento, você declara estar ciente das práticas descritas nesta política.
            </p>
          </article>

          <article className="topico-politica">
            <h2>2. Definições Importantes</h2>
            <p>
              Para facilitar a leitura e compreensão de todos os tópicos deste documento, adotamos as seguintes
              definições:
            </p>
            <ul className="lista-institucional">
              <li><strong>Dados Pessoais:</strong> qualquer informação relacionada a uma pessoa natural identificada ou identificável, como nome completo e endereço de e-mail.</li>
              <li><strong>Titular dos Dados:</strong> você, cliente, visitante ou administrador a quem se referem os dados pessoais tratados na plataforma.</li>
              <li><strong>Tratamento:</strong> toda operação realizada com dados pessoais, incluindo coleta, armazenamento, consulta, autenticação, atualização ou eliminação.</li>
              <li><strong>Controlador:</strong> a Ranch 22 Country Store, responsável pelas decisões referentes ao tratamento dos dados no âmbito deste site.</li>
            </ul>
          </article>

          <article className="topico-politica">
            <h2>3. Quais Dados Coletamos e Para Quais Finalidades</h2>
            <p>
              A Ranch 22 adota o princípio da minimização de dados, solicitando exclusivamente as informações
              indispensáveis para o funcionamento dos recursos da loja:
            </p>
            <ul className="lista-institucional">
              <li><strong>Dados de Cadastro e Autenticação:</strong> ao criar uma conta na página de cadastro, solicitamos seu nome, endereço de e-mail e uma senha de acesso. Esses dados servem para identificar o seu perfil (cliente ou administrador), validar seu login e liberar o acesso ao carrinho de compras e ao painel administrativo quando aplicável.</li>
              <li><strong>Dados de Preferências de Compra:</strong> durante a navegação no catálogo, registramos os produtos, quantidades e tamanhos/numerações que você escolhe adicionar ao carrinho para que o resumo do pedido possa ser montado corretamente.</li>
              <li><strong>Dados de Atendimento Voluntário:</strong> ao preencher o formulário de contato ou iniciar conversa no WhatsApp, coletamos nome, telefone, e-mail, cidade e mensagem informados por você exclusivamente para responder à sua solicitação, orientar sobre medidas ou conduzir trocas e devoluções.</li>
            </ul>
            <p>
              Em nenhuma hipótese a Ranch 22 coleta dados pessoais sensíveis (como origem racial, convicções
              religiosas, opiniões políticas ou dados biométricos) nem solicita dados bancários diretamente em
              formulários abertos do site.
            </p>
          </article>

          <article className="topico-politica">
            <h2>4. Segurança da Informação e Criptografia de Senhas</h2>
            <p>
              Adotamos boas práticas técnicas para proteger as informações cadastrais contra acessos não
              autorizados, alterações indevidas ou exposições acidentais. No momento do cadastro e do login, a
              senha digitada por você passa por um processo de transformação criptográfica irreversível
              (algoritmo <strong>hash SHA-256</strong>) antes de ser comparada ou gravada no servidor.
            </p>
            <p>
              Isso significa que nem mesmo a equipe técnica da loja consegue visualizar sua senha original em
              texto simples. Recomendamos, ainda assim, que você utilize uma senha exclusiva com no mínimo 6
              caracteres e evite compartilhá-la com terceiros ou deixá-la salva em dispositivos públicos.
            </p>
          </article>

          <article className="topico-politica">
            <h2>5. Uso de Armazenamento Local do Navegador (localStorage)</h2>
            <p>
              Para proporcionar uma navegação fluida sem exigir que você faça login novamente a cada troca de
              página, utilizamos o recurso nativo de armazenamento local do seu próprio navegador
              (<code>localStorage</code>). As duas chaves utilizadas pela aplicação são:
            </p>
            <ul className="lista-institucional">
              <li><code>usuario_ranch22</code>: guarda o identificador básico da sua sessão autenticada (nome, e-mail e tipo de perfil) enquanto você navega entre o catálogo, as páginas de detalhes e o carrinho.</li>
              <li><code>ranch22_carrinho</code>: mantém a lista de produtos, quantidades e tamanhos selecionados por você para que nada seja perdido caso a página seja recarregada.</li>
            </ul>
            <p>
              Essas informações permanecem exclusivamente no seu dispositivo e não são utilizadas para
              rastreamento publicitário entre sites diferentes. Ao clicar em <strong>Sair da conta</strong>, os
              dados de sessão são removidos imediatamente do armazenamento local.
            </p>
          </article>

          <article className="topico-politica">
            <h2>6. Atendimento via WhatsApp e Finalização de Pedidos</h2>
            <p>
              A conclusão dos pedidos da Ranch 22 e o envio de mensagens pelo formulário de contato ocorrem por
              meio de integração direta com o WhatsApp oficial da loja. Quando você aciona o botão
              <strong> Finalizar pelo WhatsApp</strong> ou <strong>Continuar no WhatsApp</strong>, o sistema
              apenas formata o texto com os dados informados por você e abre o aplicativo ou versão web do
              WhatsApp no seu dispositivo.
            </p>
            <p>
              A partir desse momento, a conversa passa a ocorrer diretamente entre você e nossa equipe de
              atendimento dentro do ambiente do WhatsApp, permitindo combinar com clareza formas de pagamento,
              endereço de entrega com frete grátis e acompanhamento do código de rastreamento.
            </p>
          </article>

          <article className="topico-politica">
            <h2>7. Compartilhamento de Dados com Terceiros</h2>
            <p>
              A Ranch 22 Country Store <strong>não vende, não aluga e não comercializa</strong> listas de
              e-mails, telefones ou qualquer dado pessoal dos seus clientes com terceiros, empresas de
              telemarketing ou redes de anúncios.
            </p>
            <p>
              O compartilhamento estritamente necessário ocorre apenas quando indispensável para a execução do
              serviço contratado por você — por exemplo, a utilização dos dados de destinatário (nome e
              endereço) junto aos Correios ou transportadora responsável pela entrega do seu pedido, ou quando
              houver obrigação legal ou ordem judicial específica.
            </p>
          </article>

          <article className="topico-politica">
            <h2>8. Prazos de Retenção e Armazenamento</h2>
            <p>
              Os dados cadastrais da sua conta são mantidos apenas pelo tempo necessário para cumprir as
              finalidades descritas nesta política ou enquanto o seu cadastro permanecer ativo junto à loja.
              Caso você solicite a exclusão definitiva da sua conta, os registros associados serão removidos,
              ressalvadas eventuais hipóteses em que a conservação seja exigida por lei fiscal ou regulatória.
            </p>
            <p>
              No ambiente em nuvem, dados temporários de sessão de demonstração podem ser reiniciados
              automaticamente entre atualizações do servidor, mantendo-se sempre íntegros os registros
              principais do catálogo.
            </p>
          </article>

          <article className="topico-politica">
            <h2>9. Seus Direitos como Titular dos Dados (LGPD)</h2>
            <p>
              Em total respeito ao artigo 18 da Lei Geral de Proteção de Dados, você pode solicitar à Ranch 22,
              a qualquer momento e de forma gratuita:
            </p>
            <ul className="lista-institucional">
              <li><strong>Confirmação e acesso:</strong> saber se tratamos seus dados e receber cópia das informações cadastrais vinculadas ao seu e-mail.</li>
              <li><strong>Correção:</strong> atualizar ou corrigir nome e dados que estejam incompletos, inexatos ou desatualizados.</li>
              <li><strong>Eliminação:</strong> solicitar a exclusão da sua conta e dos dados pessoais fornecidos com base no seu consentimento.</li>
              <li><strong>Informação sobre compartilhamento:</strong> obter esclarecimentos sobre eventuais parceiros logísticos envolvidos na entrega de pedidos.</li>
              <li><strong>Revogação do consentimento:</strong> encerrar sua sessão local ou pedir a desativação do seu acesso quando desejar.</li>
            </ul>
          </article>

          <article className="topico-politica">
            <h2>10. Proteção de Dados de Crianças e Adolescentes</h2>
            <p>
              A plataforma Ranch 22 Country Store destina-se ao público adulto e à realização de compras por
              pessoas maiores de 18 anos ou devidamente representadas por seus responsáveis legais. Caso
              identifiquemos o cadastro indevido de menores sem autorização, o registro poderá ser removido
              mediante solicitação dos pais ou responsáveis.
            </p>
          </article>

          <article className="topico-politica">
            <h2>11. Links Externos e Serviços de Terceiros</h2>
            <p>
              Nosso site pode conter links que direcionam para páginas e serviços externos, como WhatsApp,
              Instagram e páginas de créditos fotográficos de referência. Esses ambientes possuem políticas de
              privacidade e termos de uso próprios, sobre os quais a Ranch 22 não exerce controle. Incentivamos
              você a consultar as regras de cada plataforma ao sair do nosso domínio.
            </p>
          </article>

          <article className="topico-politica">
            <h2>12. Atualizações desta Política e Canal de Atendimento</h2>
            <p>
              Esta Política de Privacidade pode ser revisada e aprimorada periodicamente para refletir
              melhorias técnicas, novos recursos da loja ou adequações às normas vigentes. Sempre que houver
              atualizações relevantes, o texto revisado será publicado imediatamente nesta página.
            </p>
            <p>
              Se você tiver qualquer dúvida, sugestão ou solicitação relacionada à proteção dos seus dados
              pessoais, entre em contato pelo e-mail <code>contato@ranch22.com.br</code> ou pelos canais
              disponíveis na nossa página de contato.
            </p>
          </article>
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
