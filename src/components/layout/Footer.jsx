import { Link } from 'react-router-dom';
import { LinkedinLogo, InstagramLogo, TwitterLogo } from '@phosphor-icons/react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <div className="logo-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              Chaskis
            </Link>
            <p>
              Agence digitale suisse créant des expériences web uniques et innovantes depuis plus de 10 ans.
            </p>
            <div className="footer-social">
              <a href="https://linkedin.com" className="social-link" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <LinkedinLogo size={20} />
              </a>
              <a href="https://instagram.com" className="social-link" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <InstagramLogo size={20} />
              </a>
              <a href="https://twitter.com" className="social-link" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                <TwitterLogo size={20} />
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/about">À propos</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links">
              <li><Link to="/services">Création de sites web</Link></li>
              <li><Link to="/services">Applications mobiles</Link></li>
              <li><Link to="/services">E-commerce</Link></li>
              <li><Link to="/services">Design UI/UX</Link></li>
              <li><Link to="/services">Stratégie digitale</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-links">
              <li>Rue du Rhône 14</li>
              <li>1204 Genève, Suisse</li>
              <li><a href="mailto:hello@chaskis.ch">hello@chaskis.ch</a></li>
              <li><a href="tel:+41223456789">+41 22 345 67 89</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} Chaskis. Tous droits réservés.
          </p>
          <div className="footer-legal">
            <a href="#">Mentions légales</a>
            <a href="#">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
