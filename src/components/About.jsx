function About() {
  return (
    <section id="about" className="content-section section-padding">
      <div className="section-heading">
        <p className="eyebrow">About</p>
        <h2>AI와 웹을 함께 배우는 개발 입문자</h2>
      </div>
      <div className="about-grid">
        <article className="info-panel">
          <h3>전공</h3>
          <p>
            컴퓨터공학 계열 전공을 바탕으로 프로그래밍 기초, 데이터 처리,
            알고리즘을 차근차근 학습하고 있습니다.
          </p>
        </article>
        <article className="info-panel">
          <h3>관심 분야</h3>
          <p>AI / Deep Learning / Web Development</p>
        </article>
        <article className="info-panel wide-panel">
          <h3>배우고 있는 기술</h3>
          <p>
            Python으로 데이터와 모델 학습 과정을 이해하고, React로 결과를
            사용자에게 보여주는 웹 인터페이스를 만드는 방법을 익히고 있습니다.
          </p>
        </article>
      </div>
    </section>
  )
}

export default About
