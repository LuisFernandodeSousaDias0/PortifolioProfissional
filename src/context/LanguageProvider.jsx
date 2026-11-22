import { useEffect, useState } from 'react'
import { LanguageContext } from './LanguageContext.js'
import translations from '../data/translations.js'

// Guarda o idioma em um useState e salva no localStorage
// para o site lembrar a escolha do visitante.
export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') || 'pt'
    } catch {
      return 'pt'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* localStorage indisponível: apenas ignora */
    }
  }, [lang])

  const toggleLang = () => setLang((prev) => (prev === 'pt' ? 'en' : 'pt'))

  // t = textos da interface no idioma atual
  const value = { lang, setLang, toggleLang, t: translations[lang] }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
