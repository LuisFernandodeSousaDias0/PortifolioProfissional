import { cloneElement } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

// Layout principal: cabeçalho, conteúdo (página atual) e rodapé.
// A troca de página tem um fade curto. A rolagem volta ao topo só DEPOIS que a
// página antiga terminou de sair (onExitComplete), assim a tela não "pula".
export default function Layout() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.main
          id="conteudo"
          key={location.pathname}
          className="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          {outlet && cloneElement(outlet, { key: location.pathname })}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </>
  )
}
