import About from './components/About'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import './App.css'

const skills = [
  'Python',
  'TensorFlow',
  'Keras',
  'React',
  'GitHub',
  'HTML/CSS',
  'JavaScript',
]

const projects = [
  {
    title: '표정 분석 AI 모델',
    description:
      '이미지 데이터를 활용해 사람의 표정을 분류하는 딥러닝 모델을 학습하고 성능을 비교한 프로젝트입니다.',
    tech: ['Python', 'TensorFlow', 'Keras'],
  },
  {
    title: '물리 실험 보고서 정리 프로젝트',
    description:
      '실험 데이터와 계산 과정을 보기 쉽게 정리하고, 결과 해석을 구조화한 학습용 문서화 프로젝트입니다.',
    tech: ['Python', 'Data Analysis', 'Documentation'],
  },
  {
    title: '개인 포트폴리오 웹사이트',
    description:
      'React와 CSS만 사용해 자기소개, 기술 스택, 프로젝트를 한 화면에서 확인할 수 있게 만든 웹사이트입니다.',
    tech: ['React', 'HTML/CSS', 'JavaScript'],
  },
]

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Contact />
      </main>
    </div>
  )
}

export default App
