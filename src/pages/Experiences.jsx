import { useLanguage } from '../context/LanguageContext.js'
import experiences from '../data/experiences.js'
import localize from '../data/localize.js'
import Reveal from '../components/Reveal.jsx'
import './Experiences.css'

// Página "Experiências": instituição, cargo/atividade, período e descrição de cada item.
export default function Experiences() {
  const { t, lang } = useLanguage()

  return (
    <div className="container">
      <header className="page-head">
        <h1>{t.experiences.title}</h1>
        <p>{t.experiences.subtitle}</p>
      </header>

      <ul className="exp-list">
        {experiences.map((exp) => (
          <Reveal as="li" key={exp.id} className="exp">
            <p className="exp-period">{localize(exp.period, lang)}</p>
            <div>
              <h2>{localize(exp.role, lang)}</h2>
              <p className="exp-place">{localize(exp.institution, lang)}</p>
              <p className="exp-desc">{localize(exp.description, lang)}</p>
              <ul className="exp-tags">
                {exp.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
