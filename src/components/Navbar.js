import "./Navbar.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar glass">
      <h1 className="logo">
        Malhane<span>Carvalho</span>
      </h1>

      <div className="nav-links">
        <a href="#projects">Projetos</a>

        <a href="#about">Sobre</a>

        <a href="#contact">Contacto</a>
      </div>

      <div className="socials">
        <a
          href="https://github.com/malhanecarvalho"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
