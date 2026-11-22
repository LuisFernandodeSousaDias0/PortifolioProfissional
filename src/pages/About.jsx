import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { FaJava, FaReact, FaHtml5, FaCss3Alt, FaGitAlt, FaNodeJs, FaGithub } from 'react-icons/fa'
import { SiJavascript, SiSpringboot, SiVite } from 'react-icons/si'
import { useLanguage } from '../context/LanguageContext.js'
import profile from '../data/profile.js'
import SocialLinks from '../components/SocialLinks.jsx'
import Reveal from '../components/Reveal.jsx'
import './About.css'

const stack = [
  { name: 'Java', icon: FaJava },
  { name: 'Spring Boot', icon: SiSpringboot },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'React', icon: FaReact },
  { name: 'Node.js', icon: FaNodeJs },
  { name: 'Vite', icon: SiVite },
  { name: 'HTML', icon: FaHtml5 },
  { name: 'CSS', icon: FaCss3Alt },
  { name: 'Git', icon: FaGitAlt },
  { name: 'GitHub', icon: FaGithub },
]

// Entrada da página inicial: os blocos aparecem em sequência, uma única vez.
const intro = {
  hidden: { opacity: 0, y: 14 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.05 + i * 0.08, ease: [0.25, 0.1, 0.25, 1] } }),
}

// Página "Sobre mim": apresentação em PT e EN (troca pelo seletor do menu)
export default function About() {
  const { t } = useLanguage()
  const a = t.about

  return (
    <div className="container">
      <section className="hero">
        <div className="hero-text">
          <motion.h1 className="hero-name" variants={intro} initial="hidden" animate="show" custom={0}>
            {profile.name}
          </motion.h1>
          <motion.p className="hero-intro" variants={intro} initial="hidden" animate="show" custom={1}>
            {a.intro}
          </motion.p>
          <motion.div className="hero-actions" variants={intro} initial="hidden" animate="show" custom={2}>
            <Link to="/projetos" className="btn btn-primary">
              {a.ctaProjects}
            </Link>
            <Link to="/contato" className="btn btn-secondary">
              {a.ctaContact}
            </Link>
          </motion.div>
          <motion.div variants={intro} initial="hidden" animate="show" custom={3}>
            <SocialLinks />
          </motion.div>
        </div>

        <motion.aside className="card now" variants={intro} initial="hidden" animate="show" custom={2}>
          <h2 className="now-title">
            <span className="now-dot" aria-hidden="true" />
            {a.nowTitle}
          </h2>
          <dl>
            {a.now.map((item) => (
              <div key={item.term} className="now-row">
                <dt>{item.term}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      </section>

      <section className="about" aria-labelledby="about-title">
        <Reveal>
          <h2 id="about-title" className="section-title">
            {a.sectionTitle}
          </h2>
        </Reveal>

        <div className="about-body">
          <Reveal>
            {a.bio.map((paragraph) => (
              <p key={paragraph} className="about-p">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal as="dl" className="facts">
            {a.facts.map((fact) => (
              <div key={fact.term} className="fact">
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="stack" aria-labelledby="stack-title">
        <Reveal className="stack-head">
          <h2 id="stack-title" className="section-title">
            {a.stackTitle}
          </h2>
          <p>{a.stackText}</p>
        </Reveal>
        <Reveal as="ul" className="stack-list">
          {stack.map(({ name, icon: Icon }) => (
            <li key={name} className="stack-item">
              <Icon aria-hidden="true" />
              {name}
            </li>
          ))}
        </Reveal>
      </section>
    </div>
  )
}
