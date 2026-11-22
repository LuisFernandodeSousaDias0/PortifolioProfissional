import { useLanguage } from '../context/LanguageContext.js'
import SocialLinks from './SocialLinks.jsx'
import profile from '../data/profile.js'
import './Footer.css'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. {t.footer}
        </p>
        <SocialLinks />
      </div>
    </footer>
  )
}
