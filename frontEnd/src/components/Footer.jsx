import { NavLink } from 'react-router-dom'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { linkWhatsApp } from '../utils/whatsapp'

function Footer() {
  return (
    <footer>
      <section className="footer1">

        <aside className="tituloFooter">
          <p className="nomeMarca">RANCH 22</p>

          <p className="subtituloMarca">
            COUNTRY STORE
          </p>
        </aside>

        <article className="secoes1">

          <aside className="informacoesfooter1">
            <NavLink className="link1" to="/SOBRE">
              SOBRE
            </NavLink>

            <NavLink className="link1" to="/SERVICOS">
              SERVIÇOS
            </NavLink>

            <NavLink className="link1" to="/CONTATO">
              CONTATO
            </NavLink>

            <NavLink className="link1" to="/TROCAS">
              TROCAS E DEVOLUÇÕES
            </NavLink>

            <NavLink className="link1" to="/POLITICA">
              POLÍTICA DE PRIVACIDADE
            </NavLink>
          </aside>

          <aside className="logosSociais">

            <a
              href="https://www.instagram.com/lojaranch22?jplx=enpnb3ltaXp5cjg2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>

          </aside>

          <aside className="contatosFooter">
            <p>(34) 99669-5900</p>
            <p>contato@ranch22.com.br</p>
          </aside>

        </article>

        <article className="copyright1">
          <small>
            © 2026 Ranch 22 Country Store
          </small>
        </article>

      </section>
    </footer>
  )
}

export default Footer
