import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import './index.css'
import App from './App.jsx'
import LanguageProvider from './context/LanguageProvider.jsx'

// BrowserRouter    -> navegação entre páginas sem recarregar o site
// MotionConfig     -> reducedMotion="user" desliga as animações para quem ativou
//                     "reduzir movimento" no sistema (acessibilidade)
// LanguageProvider -> idioma (PT/EN) disponível para todos os componentes
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
)
