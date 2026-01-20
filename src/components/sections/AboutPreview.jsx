import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from '@phosphor-icons/react';
import './AboutPreview.css';

const features = [
  'Approche sur mesure',
  'Technologies modernes',
  'Support réactif',
  'Qualité suisse',
];

const AboutPreview = () => {
  return (
    <section className="section section-dark">
      <div className="container">
        <div className="about-grid">
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-image-main">
              <div className="about-image-placeholder">
                <svg width="150" height="150" viewBox="0 0 24 24" fill="none" stroke="rgba(99, 102, 241, 0.5)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
            </div>
            <motion.div
              className="about-experience"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="about-experience-value">10+</div>
              <div className="about-experience-label">Années d'expérience</div>
            </motion.div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">À propos de nous</span>
            <h2>Une équipe passionnée au service de votre réussite</h2>
            <p className="about-text">
              Fondée en Suisse, Chaskis est une agence digitale à taille humaine qui place l'innovation
              et la satisfaction client au coeur de ses priorités. Notre équipe d'experts combine
              créativité et expertise technique pour donner vie à vos projets les plus ambitieux.
            </p>
            <p className="about-text">
              Nous croyons que chaque projet est unique et mérite une attention particulière.
              C'est pourquoi nous travaillons en étroite collaboration avec nos clients pour
              comprendre leurs besoins et dépasser leurs attentes.
            </p>

            <div className="about-features">
              {features.map((feature, index) => (
                <motion.div
                  className="about-feature"
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Check className="about-feature-icon" size={24} weight="bold" />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>

            <Link to="/about" className="btn btn-primary">
              Découvrir notre histoire
              <ArrowRight className="btn-icon" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
