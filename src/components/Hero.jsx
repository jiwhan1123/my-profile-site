function Hero() {
  return (
    <section id="home" className="hero-section section-padding">
      <div className="hero-content">
        <p className="eyebrow">AI Developer Beginner Portfolio</p>
        <h1>안녕하세요, AI 개발을 배우는 대학생입니다.</h1>
        <p className="hero-description">
          딥러닝과 웹 개발을 함께 공부하며, 작은 실험을 실제 프로젝트로
          연결하는 개발자가 되고 싶습니다.
        </p>
        <a className="primary-button" href="#projects">
          Projects 보기
        </a>
      </div>

      <aside className="developer-card" aria-label="Developer profile summary">
        <div className="terminal-bar">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <pre>
          <code>{`const student = {
  major: 'Computer Science',
  focus: ['AI', 'Deep Learning', 'Web'],
  currentGoal: 'Build useful projects'
}`}</code>
        </pre>
      </aside>
    </section>
  )
}

export default Hero
