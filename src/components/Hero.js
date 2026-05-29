import "./Hero.css";
import { motion } from "framer-motion";
import profile from "../assets/profile.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Web Developer
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Desenvolvedora Front-End criando interfaces modernas, elegantes e
          experiências digitais memoráveis.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <a href="#projects" className="btn btn-primary">
            Ver Projetos
          </a>

          <a
            href="https://github.com/malhanecarvalho"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            GitHub
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="glow"></div>

        <img src={profile} alt="Malhane" />
      </motion.div>
    </section>
  );
}

export default Hero;
