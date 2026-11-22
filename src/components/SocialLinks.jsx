import { getChannels } from '../data/channels.js'
import './SocialLinks.css'

// Ícones clicáveis de contato. Só aparecem os canais preenchidos em data/profile.js.
export default function SocialLinks() {
  return (
    <ul className="social">
      {getChannels().map(({ key, label, href, icon: Icon }) => (
        <li key={key}>
          <a
            href={href}
            className="social-link"
            aria-label={label}
            title={label}
            target={key === 'email' ? undefined : '_blank'}
            rel="noopener noreferrer"
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
