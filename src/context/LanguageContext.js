import { createContext, useContext } from 'react'

// Contexto que guarda o idioma atual ('pt' ou 'en').
export const LanguageContext = createContext(null)

// Hook para usar o idioma em qualquer componente: const { lang, t, toggleLang } = useLanguage()
export function useLanguage() {
  return useContext(LanguageContext)
}
