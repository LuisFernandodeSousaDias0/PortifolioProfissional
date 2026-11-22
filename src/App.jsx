import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import About from './pages/About.jsx'
import Projects from './pages/Projects.jsx'
import Experiences from './pages/Experiences.jsx'
import Contact from './pages/Contact.jsx'

// Rotas do site. O Layout (header + footer) envolve todas as páginas,
// e o <Outlet /> dentro dele mostra a página da rota atual.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<About />} />
        <Route path="/projetos" element={<Projects />} />
        <Route path="/experiencias" element={<Experiences />} />
        <Route path="/contato" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
