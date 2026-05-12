function Skills({ skills }) {
  return (
    <section id="skills" className="content-section section-padding">
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2>현재 공부하고 사용하는 기술</h2>
      </div>
      <ul className="skill-grid">
        {skills.map((skill) => (
          <li className="skill-card" key={skill}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Skills
