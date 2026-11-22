import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { FaGithub } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext.js'
import projects from '../data/projects.js'
import localize from '../data/localize.js'
import Reveal from '../components/Reveal.jsx'
import Lightbox from '../components/Lightbox.jsx'
import './Projects.css'

// '2026-11-16' -> 'Novembro de 2026' / 'November 2026'
function formatDate(date, lang) {
  const [year, month] = date.split('-').map(Number)
  const text = new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, month - 1))
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// Página "Projetos": linha do tempo dinâmica.
// Os projetos vêm de data/projects.js, são ordenados por data com .sort()
// (do mais antigo para o mais recente) e renderizados com .map().
export default function Projects() {
  const { t, lang } = useLanguage()
  const sorted = [...projects].sort((a, b) => a.date.localeCompare(b.date))

  return (
    <div className="container">
      <header className="page-head">
        <h1>{t.projects.title}</h1>
        <p>{t.projects.subtitle}</p>
      </header>

      <ol className="timeline">
        {sorted.map((project) => (
          <ProjectItem key={project.id} project={project} t={t} lang={lang} />
        ))}
      </ol>
    </div>
  )
}

function ProjectItem({ project, t, lang }) {
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const image = project.images[active]
  const alt = localize(image.alt, lang)

  return (
    <li className="timeline-item">
      <span className="timeline-dot" aria-hidden="true" />
      <time className="timeline-date" dateTime={project.date}>
        {formatDate(project.date, lang)}
      </time>

      <Reveal as="article" className="card project">
        <div className="project-media">
          <button
            className={`project-shot ${image.fit === 'contain' ? 'is-contain' : ''}`}
            onClick={() => setZoomed(true)}
            aria-label={`${t.projects.openImage}: ${alt}`}
          >
            <img src={image.src} alt={alt} loading="lazy" />
          </button>

          {project.images.length > 1 && (
            <div className="project-thumbs" role="group" aria-label={t.projects.gallery}>
              {project.images.map((img, i) => (
                <button
                  key={img.src}
                  className={`thumb ${i === active ? 'is-active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={localize(img.alt, lang)}
                  aria-pressed={i === active}
                >
                  <img src={img.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="project-body">
          <p className="project-status">{localize(project.status, lang)}</p>
          <h2>{project.name}</h2>
          <p className="project-desc">{localize(project.description, lang)}</p>

          <h3>{t.projects.highlights}</h3>
          <ul className="project-highlights">
            {localize(project.highlights, lang).map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <ul className="project-tech">
            {project.technologies.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>

          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-secondary project-repo">
            <FaGithub aria-hidden="true" /> {t.projects.repo}
          </a>
        </div>
      </Reveal>

      <AnimatePresence>
        {zoomed && (
          <Lightbox image={image} alt={alt} onClose={() => setZoomed(false)} closeLabel={t.projects.close} />
        )}
      </AnimatePresence>
    </li>
  )
}
