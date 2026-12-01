import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import './Perfil.css'

const CHAVE_USUARIO = 'usuario_ranch22'

function lerUsuarioSalvo() {
  try {
    const salvo = localStorage.getItem(CHAVE_USUARIO)
    return salvo ? JSON.parse(salvo) : null
  } catch {
    return null
  }
}

function Perfil() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState(lerUsuarioSalvo)

  const encerrarSessao = () => {
    localStorage.removeItem(CHAVE_USUARIO)
    window.dispatchEvent(new Event('ranch22-auth-changed'))
    setUsuario(null)
    navigate('/LOGIN')
  }

  return (
    <main className="pagina-perfil">
      <header className="perfil-cabecalho">
        <h1>ÁREA DO CLIENTE</h1>
        <p>Confira os dados da sua conta na Ranch 22</p>
      </header>

      {usuario ? (
        <section className="painel-usuario">
          <div className="cabecalho-usuario">
            <div className="info-usuario-topo">
              <h2>Olá, {usuario.nome}</h2>
              <span>
                {usuario.tipo === 'admin' ? 'Administrador Ranch 22' : 'Cliente Ranch 22'}
              </span>
            </div>
            <button type="button" className="btn-logout" onClick={encerrarSessao}>
              Sair da conta
            </button>
          </div>

          <div className="grid-detalhes-usuario">
            <div className="card-dado">
              <strong>E-mail</strong>
              <span>{usuario.email}</span>
            </div>
            <div className="card-dado">
              <strong>Perfil</strong>
              <span>{usuario.tipo === 'admin' ? 'Administrador' : 'Cliente'}</span>
            </div>
          </div>

          <div className="resumo-sacola" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {usuario.tipo === 'admin' && (
              <NavLink to="/cadastrar-produto" className="butaodevermais">
                Cadastrar / Gerenciar Produtos
              </NavLink>
            )}
            <NavLink to="/CARRINHO" className="butaodevermais">
              Ir para o Carrinho
            </NavLink>
            <NavLink to="/" className="butaodevermais">
              Explorar Loja
            </NavLink>
          </div>
        </section>
      ) : (
        <section className="card-autenticacao" style={{ textAlign: 'center', padding: '32px' }}>
          <h2>Você ainda não entrou na sua conta</h2>
          <p style={{ margin: '12px 0 24px', color: '#66564a' }}>
            Faça login ou crie seu cadastro para acessar sua conta.
          </p>
          <NavLink to="/LOGIN" className="btn-autenticar" style={{ display: 'inline-block', textDecoration: 'none' }}>
            Ir para Login / Cadastro
          </NavLink>
        </section>
      )}
    </main>
  )
}

export default Perfil
