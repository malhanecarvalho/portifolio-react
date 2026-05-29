import "./Projects.css";

const projects = [
  {
    title: "Netflix Clone",
    description: "Clone moderno da Netflix usando React.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "Weather App",
    description: "Aplicação moderna de previsão do tempo.",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "Movie App",
    description: "Catálogo de filmes consumindo API.",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="title">Projetos em Destaque</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card glass" key={index}>
            <img src={project.image} alt={project.title} />

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <a
                href="https://github.com/malhanecarvalho"
                target="_blank"
                rel="noreferrer"
              >
                Ver Projeto
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
