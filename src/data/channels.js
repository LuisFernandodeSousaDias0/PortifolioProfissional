import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import profile from './profile.js'

// Lista de canais de contato. Só aparecem os que estiverem preenchidos em data/profile.js.
export function getChannels() {
  return [
    { key: 'email', label: 'E-mail', href: `mailto:${profile.email}`, icon: HiOutlineMail, handle: profile.email },
    { key: 'whatsapp', label: 'WhatsApp', href: profile.whatsapp && `https://wa.me/${profile.whatsapp}`, icon: FaWhatsapp, handle: profile.whatsapp },
    { key: 'linkedin', label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedinIn, handle: profile.linkedin && profile.linkedin.replace(/^https?:\/\/(www\.)?/, '') },
    { key: 'github', label: 'GitHub', href: profile.github, icon: FaGithub, handle: profile.github.replace(/^https?:\/\//, '') },
  ].filter((c) => c.handle)
}

