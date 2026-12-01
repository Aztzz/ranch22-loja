import { useState } from 'react'
import { FaClock, FaEnvelope, FaInstagram, FaMapMarkerAlt, FaShieldAlt, FaTruck, FaWhatsapp } from 'react-icons/fa'
import { linkWhatsApp } from '../utils/whatsapp'
import './Institucional.css'

function Contato() {
  const [formContato, setFormContato] = useState({
    nome: '',
    whatsapp: '',
    email: '',
    cidade: '',
    categoria: '',
    tamanho: '',
    assunto: 'Dúvida sobre produtos',
    mensagem: ''
  })
  const [statusEnvio, setStatusEnvio] = useState('')

  function enviarContato(evento) {
    evento.preventDefault()
    const resumo = [
      `Olá, Ranch 22! Meu nome é ${formContato.nome.trim()}.`,
      formContato.whatsapp.trim() && `WhatsApp: ${formContato.whatsapp.trim()}`,
      formContato.email.trim() && `E-mail: ${formContato.email.trim()}`,
      formContato.cidade.trim() && `Cidade/UF: ${formContato.cidade.trim()}`,
      formContato.categoria && `Peça de interesse: ${formContato.categoria}`,
      formContato.tamanho.trim() && `Tamanho / Numeração: ${formContato.tamanho.trim()}`,
      `Assunto: ${formContato.assunto}`,
      formContato.mensagem.trim() && `Mensagem: ${formContato.mensagem.trim()}`
    ]
      .filter(Boolean)
      .join('\n')

    window.open(linkWhatsApp(resumo), '_blank', 'noopener,noreferrer')
    setStatusEnvio('Abrindo o WhatsApp com todos os seus dados e preferências preenchidos!')
  }

  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Fale Conosco</h1>
          <p>
            Atendimento próximo, rápido e sem robôs. Tire dúvidas sobre peças, numeração de botas, tamanhos
            de roupas, entregas ou trocas diretamente com a nossa equipe.
          </p>
        </header>

        <section className="bloco-conteudo-historia">
          <h2>Estamos aqui para ajudar você a escolher certo</h2>
          <p>
            Na <strong>Ranch 22 Country Store</strong>, acreditamos que um bom atendimento faz toda a
            diferença na hora de comprar moda country pela internet. Seja para confirmar as medidas exatas de
            uma camisa xadrez, verificar a forma de uma bota texana, consultar prazos para a sua região ou
            solicitar uma troca, nossa equipe atende cada mensagem de forma individualizada.
          </p>
          <p>
            Você pode preencher o formulário completo abaixo — informando inclusive qual tipo de roupa ou
            calçado procura e o seu tamanho — para iniciar o atendimento já pronto no nosso WhatsApp, ou usar
            diretamente os nossos canais oficiais.
          </p>
        </section>

        <div className="grid-contato">
          <section className="bloco-conteudo-historia">
            <h2>Canais oficiais de atendimento</h2>
            <p>
              Respondemos todas as solicitações em ordem de chegada durante o horário comercial. Mensagens
              enviadas à noite ou aos domingos são respondidas logo nas primeiras horas do próximo dia útil.
            </p>

            <div className="canal-item">
              <div className="canal-icone" aria-hidden="true"><FaWhatsapp /></div>
              <div>
                <strong>WhatsApp Principal</strong>
                <a href={linkWhatsApp('Olá! Gostaria de falar com o atendimento da Ranch 22.')} target="_blank" rel="noopener noreferrer">
                  (34) 99669-5900
                </a>
              </div>
            </div>

            <div className="canal-item">
              <div className="canal-icone" aria-hidden="true"><FaInstagram /></div>
              <div>
                <strong>Instagram</strong>
                <a
                  href="https://www.instagram.com/lojaranch22?jplx=enpnb3ltaXp5cjg2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @lojaranch22
                </a>
              </div>
            </div>

            <div className="canal-item">
              <div className="canal-icone" aria-hidden="true"><FaEnvelope /></div>
              <div>
                <strong>E-mail de Suporte & Pós-Venda</strong>
                <a href="mailto:contato@ranch22.com.br">contato@ranch22.com.br</a>
              </div>
            </div>

            <div className="canal-item">
              <div className="canal-icone" aria-hidden="true"><FaClock /></div>
              <div>
                <strong>Horário de Funcionamento</strong>
                <span>Segunda a Sexta: 08h às 18h • Sábado: 08h às 13h</span>
              </div>
            </div>

            <div className="canal-item">
              <div className="canal-icone" aria-hidden="true"><FaMapMarkerAlt /></div>
              <div>
                <strong>Origem e Abrangência</strong>
                <span>Triângulo Mineiro (MG) • Envios com frete grátis para todo o Brasil</span>
              </div>
            </div>

            <div className="canal-item">
              <div className="canal-icone" aria-hidden="true"><FaTruck /></div>
              <div>
                <strong>Prazos de Resposta e Despacho</strong>
                <span>Retorno no WhatsApp em minutos durante o expediente • Despacho em até 1 dia útil</span>
              </div>
            </div>
          </section>

          <section className="form-contato-card">
            <h3>Envie uma Mensagem</h3>
            <p>Preencha os campos abaixo para iniciar um atendimento completo no WhatsApp</p>

            <form onSubmit={enviarContato} onChange={() => setStatusEnvio('')}>
              <div className="campo-grupo">
                <label htmlFor="contato-nome">Nome Completo *</label>
                <input
                  id="contato-nome"
                  type="text"
                  required
                  placeholder="Ex: João Pedro Ferreira"
                  value={formContato.nome}
                  onChange={e => setFormContato({ ...formContato, nome: e.target.value })}
                />
              </div>

              <div className="campo-duplo">
                <div className="campo-grupo">
                  <label htmlFor="contato-whatsapp">WhatsApp com DDD *</label>
                  <input
                    id="contato-whatsapp"
                    type="tel"
                    required
                    placeholder="(34) 99999-9999"
                    value={formContato.whatsapp}
                    onChange={e => setFormContato({ ...formContato, whatsapp: e.target.value })}
                  />
                </div>

                <div className="campo-grupo">
                  <label htmlFor="contato-email">E-mail</label>
                  <input
                    id="contato-email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formContato.email}
                    onChange={e => setFormContato({ ...formContato, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="campo-duplo">
                <div className="campo-grupo">
                  <label htmlFor="contato-cidade">Cidade / Estado</label>
                  <input
                    id="contato-cidade"
                    type="text"
                    placeholder="Ex: Uberlândia - MG"
                    value={formContato.cidade}
                    onChange={e => setFormContato({ ...formContato, cidade: e.target.value })}
                  />
                </div>

                <div className="campo-grupo">
                  <label htmlFor="contato-assunto">Assunto</label>
                  <select
                    id="contato-assunto"
                    value={formContato.assunto}
                    onChange={e => setFormContato({ ...formContato, assunto: e.target.value })}
                  >
                    <option value="Dúvida sobre produtos">Dúvida sobre produtos</option>
                    <option value="Tamanho e medidas">Tamanho e medidas</option>
                    <option value="Consultoria de look country">Consultoria de look country</option>
                    <option value="Trocas e devoluções">Trocas e devoluções</option>
                    <option value="Outros assuntos">Outros assuntos</option>
                  </select>
                </div>
              </div>

              <div className="campo-duplo">
                <div className="campo-grupo">
                  <label htmlFor="contato-categoria">Roupa ou Peça de Interesse</label>
                  <select
                    id="contato-categoria"
                    value={formContato.categoria}
                    onChange={e => setFormContato({ ...formContato, categoria: e.target.value })}
                  >
                    <option value="">Selecione (opcional)</option>
                    <option value="Camisas Masculinas / Femininas">Camisas</option>
                    <option value="Botas Texanas / Botinas">Botas</option>
                    <option value="Calçados Casuais">Calçados</option>
                    <option value="Jaquetas Jeans / Lona">Jaquetas</option>
                    <option value="Calças Jeans / Sarja">Calças</option>
                    <option value="Chapéus de Feltro / Palha">Chapéus</option>
                    <option value="Cintos, Fivelas e Acessórios">Acessórios</option>
                    <option value="Bolsas, Canecas e Outros">Outros</option>
                  </select>
                </div>

                <div className="campo-grupo">
                  <label htmlFor="contato-tamanho">Tamanho ou Numeração</label>
                  <input
                    id="contato-tamanho"
                    type="text"
                    placeholder="Ex: M, G, 40 ou 42"
                    value={formContato.tamanho}
                    onChange={e => setFormContato({ ...formContato, tamanho: e.target.value })}
                  />
                </div>
              </div>

              <div className="campo-grupo">
                <label htmlFor="contato-mensagem">Sua Mensagem *</label>
                <textarea
                  id="contato-mensagem"
                  rows="4"
                  required
                  placeholder="Conte qual produto chamou sua atenção, suas medidas ou como podemos ajudar..."
                  value={formContato.mensagem}
                  onChange={e => setFormContato({ ...formContato, mensagem: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-enviar-contato">
                <FaWhatsapp /> Continuar no WhatsApp
              </button>

              {statusEnvio && (
                <p className="mensagem-contato" role="status">{statusEnvio}</p>
              )}
            </form>
          </section>
        </div>

        <section className="bloco-conteudo-historia" style={{ marginTop: '28px' }}>
          <h2>Perguntas frequentes antes de entrar em contato</h2>
          <div className="faq-lista">
            <article className="faq-item">
              <h3>Como funciona a finalização de compra na Ranch 22?</h3>
              <p>
                Você escolhe as peças, seleciona o tamanho (para roupas) ou a numeração (para botas e calçados),
                adiciona ao carrinho e clica em <strong>Finalizar pelo WhatsApp</strong>. O resumo completo vai
                pronto para nossa equipe confirmar o pagamento (Pix ou cartão) e liberar o envio com frete grátis.
              </p>
            </article>
            <article className="faq-item">
              <h3>Vocês enviam fotos ou medidas reais da peça antes do pagamento?</h3>
              <p>
                Sim! Caso tenha qualquer dúvida sobre tonalidade do couro, largura do cano da bota, barra da
                calça ou comprimento da manga, basta solicitar pelo formulário acima ou direto no WhatsApp.
              </p>
            </article>
            <article className="faq-item">
              <h3>Qual é o prazo de retorno por e-mail?</h3>
              <p>
                <FaShieldAlt aria-hidden="true" /> Mensagens enviadas para <code>contato@ranch22.com.br</code> são
                respondidas em até 1 dia útil, mas se precisar de resposta imediata recomendamos o WhatsApp.
              </p>
            </article>
          </div>
        </section>

        <div className="chamada-rodape" style={{ marginTop: '28px' }}>
          <h2>Nos conheça melhor</h2>
          <p>
            Acompanhe novidades, bastidores, lançamentos e looks completos diretamente no nosso Instagram oficial.
          </p>
          <div className="acoes-chamada">
            <a
              className="btn-institucional-acao"
              href="https://www.instagram.com/lojaranch22?jplx=enpnb3ltaXp5cjg2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram aria-hidden="true" /> Seguir @lojaranch22 no Instagram
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contato
