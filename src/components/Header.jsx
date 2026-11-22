import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { HiMenu, HiX } from 'react-icons/hi'
import { useLanguage } from '../context/LanguageContext.js'
import './Header.css'

// Cabeçalho fixo com o menu de navegação.
// - Ganha uma borda quando a página é rolada (para separar do conteúdo)
// - A página atual fica sublinhada
// - No celular, os links aparecem num painel abaixo do cabeçalho
export default function Header() {
  const { t, lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  const links = [
    { to: '/', label: t.nav.about },
    { to: '/projetos', label: t.nav.projects },
    { to: '/experiencias', label: t.nav.experiences },
    { to: '/contato', label: t.nav.contact },
  ]

  return (
    <header className={`header ${scrolled || open ? 'is-solid' : ''}`}>
      <div className="container header-bar">
        <Link to="/" className="brand" onClick={close}>
          Luis Fernando
        </Link>

        <nav className="nav" aria-label="Principal">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end className="nav-link">
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-tools">
          <div className="lang" role="group" aria-label={t.langLabel}>
            {['pt', 'en'].map((code) => (
              <button
                key={code}
                className={`lang-opt ${lang === code ? 'is-on' : ''}`}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            className="menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="container mobile-nav-inner">
              {links.map((link) => (
                <NavLink key={link.to} to={link.to} end className="mobile-link" onClick={close}>
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
