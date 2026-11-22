import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import { HiX } from 'react-icons/hi'
import './Lightbox.css'

// Imagem ampliada em tela cheia. Fecha com ESC, clicando fora ou no X.
export default function Lightbox({ image, alt, onClose, closeLabel }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    // trava a rolagem da página enquanto a imagem está aberta
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  return createPortal(
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.img
        src={image.src}
        alt={alt}
        className="lightbox-img"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.97 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.97 }}
        transition={{ duration: 0.2 }}
      />
      <button className="lightbox-close" onClick={onClose} aria-label={closeLabel} autoFocus>
        <HiX />
      </button>
    </motion.div>,
    document.body,
  )
}
