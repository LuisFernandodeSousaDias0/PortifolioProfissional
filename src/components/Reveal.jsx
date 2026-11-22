import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

// Faz o conteúdo aparecer suavemente quando chega na tela (uma vez só).
// Em vez de depender só do "whileInView", checa a posição a cada rolagem:
// se o elemento já está na tela OU já passou dela (rolagem muito rápida, link
// para o fim da página...), ele é mostrado. Assim nada fica invisível.
export default function Reveal({ children, delay = 0, as = 'div', className, ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const check = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        setVisible(true)
        cleanup()
      }
    }
    const cleanup = () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }

    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    const frame = requestAnimationFrame(check) // confere logo na primeira renderização
    return () => {
      cancelAnimationFrame(frame)
      cleanup()
    }
  }, [])

  const Tag = motion[as]
  return (
    <Tag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
