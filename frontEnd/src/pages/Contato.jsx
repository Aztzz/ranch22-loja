import { useState } from 'react'
import { FaClock, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa'
import { linkWhatsApp } from '../utils/whatsapp'
import './Institucional.css'

function Contato() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [assunto, setAssunto] = useState('')
  const [textoMensagem, setTextoMensagem] = useState('')
  const [mensagem, setMensagem] = useState('')

  function enviarContato(evento) {
    evento.preventDefault()
    const resumo = [
      `Olá, Ranch 22! Meu nome é ${nome.trim()}.`,
      `E-mail: ${email.trim()}`,
      `Assunto: ${assunto}`,
      `Mensagem: ${textoMensagem.trim()}`
    ].join('\n')

    window.open(linkWhatsApp(resumo), '_blank', 'noopener,noreferrer')
    setMensagem('Abrindo o WhatsApp com a sua mensagem preenchida!')
  }

  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Fale Conosco</h1>
          <p>
            Tire dúvidas sobre tamanhos, numeração de calçados, pedidos ou trocas diretamente com a nossa equipe.
          </p>
        </header>

        <section className="bloco-conteudo-historia">
          <h2>Atendimento direto e sem burocracia</h2>
          <p>
            Na Ranch 22, você conversa diretamente com pessoas que conhecem cada peça do catálogo. Seja
            para confirmar a medida de uma camisa, consultar a disponibilidade de uma numeração específica
            de bota, acompanhar uma entrega ou solicitar uma troca, nosso time está pronto para responder
            com agilidade e clareza.
          </p>
          <p>
            Para tornar o atendimento ainda mais rápido, você pode preencher o formulário ao lado — ele
            organiza todas as informações automaticamente e abre a conversa pronta no nosso WhatsApp — ou
            utilizar qualquer um dos canais listados abaixo.
          </p>
        </section>

        <div className="grid-contato">
          <section className="bloco-conteudo-historia">
            <h2>Canais de atendimento</h2>
            <p>
              Escolha o canal de sua preferência. Todas as mensagens recebidas fora do horário comercial são
              respondidas logo no início do próximo dia útil.
            </p>

            <div className="canal-item">
              <div className="canal-icone" aria-hidden="true"><FaWhatsapp /></div>
              <div>
                <strong>WhatsApp da Loja</strong>
                <a href={linkWhatsApp('Olá! Gostaria de falar com o atendimento da Ranch 22.')} target="_blank" rel="noopener noreferrer">
                  (34) 99999-8888
                </a>
              </div>
            </div>

            <div className="canal-item">
              <div className="canal-icone" aria-hidden="true"><FaEnvelope /></div>
              <div>
                <strong>E-mail de Suporte</strong>
                <a href="mailto:contato@ranch22.com.br">contato@ranch22.com.br</a>
              </div>
            </div>

            <div className="canal-item">
              <div className="canal-icone" aria-hidden="true"><FaClock /></div>
              <div>
                <strong>Horário de funcionamento</strong>
                <span>Segunda a Sexta: 08h às 18h • Sábado: 09h às 13h</span>
              </div>
            </div>

            <div className="canal-item">
              <div className="canal-icone" aria-hidden="true"><FaMapMarkerAlt /></div>
              <div>
                <strong>Abrangência de entrega</strong>
                <span>Loja online com envio grátis para todos os estados do Brasil</span>
              </div>
            </div>

            <a
              className="btn-whatsapp-inst"
              href={linkWhatsApp('Olá! Preciso de atendimento na Ranch 22.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" /> Iniciar conversa no WhatsApp
            </a>
          </section>

          <section className="formulario-contato-card">
            <h2>Envie sua mensagem</h2>
            <p>
              Preencha os campos abaixo com os detalhes da sua dúvida. Ao enviar, seu WhatsApp será aberto
              com a mensagem já formatada para nossa equipe.
            </p>
            <form onSubmit={enviarContato} onChange={() => setMensagem('')}>
              <div className="campo-institucional">
                <label htmlFor="contato-nome">Nome completo *</label>
                <input
                  id="contato-nome"
                  name="nome"
                  autoComplete="name"
                  placeholder="Ex: João Silva"
                  value={nome}
                  onChange={e => setNome(e.target.value)}
                  required
                  maxLength={100}
                />
              </div>
              <div className="campo-institucional">
                <label htmlFor="contato-email">E-mail *</label>
                <input
                  id="contato-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  maxLength={254}
                />
              </div>
              <div className="campo-institucional">
                <label htmlFor="contato-assunto">Assunto *</label>
                <select
                  id="contato-assunto"
                  name="assunto"
                  value={assunto}
                  onChange={e => setAssunto(e.target.value)}
                  required
                >
                  <option value="" disabled>Selecione um assunto</option>
                  <option value="Dúvida sobre produtos">Dúvida sobre produtos</option>
                  <option value="Tamanhos e numeração">Tamanhos e numeração</option>
                  <option value="Trocas e devoluções">Trocas e devoluções</option>
                  <option value="Outros assuntos">Outros assuntos</option>
                </select>
              </div>
              <div className="campo-institucional">
                <label htmlFor="contato-mensagem">Mensagem *</label>
                <textarea
                  id="contato-mensagem"
                  name="mensagem"
                  rows={5}
                  placeholder="Informe o nome da peça, tamanho desejado ou descreva como podemos ajudar..."
                  value={textoMensagem}
                  onChange={e => setTextoMensagem(e.target.value)}
                  required
                  maxLength={2000}
                />
              </div>
              <button className="btn-institucional-acao" type="submit">
                <FaWhatsapp aria-hidden="true" /> Enviar pelo WhatsApp
              </button>
              <p className="mensagem-contato" role="status">{mensagem}</p>
            </form>
          </section>
        </div>

        <section className="bloco-conteudo-historia" style={{ marginTop: '24px' }}>
          <h2>Perguntas frequentes antes do contato</h2>
          <ul className="lista-institucional">
            <li><strong>Como finalizo minha compra?</strong> Adicione as peças desejadas com o tamanho ou numeração escolhida ao carrinho e clique em <em>Finalizar pelo WhatsApp</em> para combinar o pagamento e o envio com frete grátis.</li>
            <li><strong>Posso tirar dúvidas sobre medidas antes de comprar?</strong> Sim! Basta informar o nome do produto e sua altura/peso ou número habitual de calçado que enviamos a recomendação ideal.</li>
            <li><strong>Qual o prazo para retorno por e-mail?</strong> Mensagens enviadas para <code>contato@ranch22.com.br</code> são respondidas em até 1 dia útil.</li>
          </ul>
        </section>
      </div>
    </main>
  )
}

export default Contato
