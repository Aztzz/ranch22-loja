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

        <div className="grid-contato">
          <section className="bloco-conteudo-historia">
            <h2>Canais de atendimento</h2>
            <p>
              Nosso atendimento é rápido e personalizado. Escolha o canal que preferir para falar com a Ranch 22:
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
                <strong>E-mail</strong>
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
                <strong>Abrangência</strong>
                <span>Loja online com envio grátis para todo o Brasil</span>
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
            <p>Preencha os campos abaixo para iniciar o atendimento direto no nosso WhatsApp.</p>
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
                  placeholder="Descreva como podemos ajudar você..."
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
      </div>
    </main>
  )
}

export default Contato
