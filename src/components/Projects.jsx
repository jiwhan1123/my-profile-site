function Projects({ projects }) {
  return (
    <section id="projects" className="content-section section-padding">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>학습하며 만들어 본 프로젝트</h2>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <ul className="tech-list" aria-label={`${project.title} 사용 기술`}>
              {project.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <a className="secondary-button" href="#contact">
              자세히 보기
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
