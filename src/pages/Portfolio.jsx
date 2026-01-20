import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';
import CTA from '../components/sections/CTA';
import './Portfolio.css';

const categories = ['Tous', 'Site Web', 'Application', 'E-commerce', 'Branding'];

const projects = [
  {
    id: 1,
    title: 'E-commerce Mode Luxe',
    category: 'E-commerce',
    description: 'Boutique en ligne haut de gamme avec expérience immersive',
    color: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  },
  {
    id: 2,
    title: 'App Fitness & Bien-être',
    category: 'Application',
    description: 'Application mobile de coaching sportif personnalisé',
    color: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
  },
  {
    id: 3,
    title: 'Startup Tech - Identité',
    category: 'Branding',
    description: 'Identité visuelle complète pour une startup innovante',
    color: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
  },
  {
    id: 4,
    title: 'Plateforme SaaS B2B',
    category: 'Site Web',
    description: 'Application web de gestion pour entreprises',
    color: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
  },
  {
    id: 5,
    title: 'Restaurant Gastronomique',
    category: 'Site Web',
    description: 'Site vitrine avec réservation en ligne',
    color: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
  },
  {
    id: 6,
    title: 'App Bancaire Mobile',
    category: 'Application',
    description: 'Application de gestion bancaire sécurisée',
    color: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
  },
  {
    id: 7,
    title: 'Marketplace Artisans',
    category: 'E-commerce',
    description: 'Plateforme multi-vendeurs pour artisans locaux',
    color: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
  },
  {
    id: 8,
    title: 'Cabinet Médical',
    category: 'Site Web',
    description: 'Site web avec prise de rendez-vous intégrée',
    color: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  },
  {
    id: 9,
    title: 'Agence Immobilière',
    category: 'Branding',
    description: 'Refonte complète de l\'identité visuelle',
    color: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  },
];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');

  const filteredProjects = activeFilter === 'Tous'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <>
      {/* Page Header */}
      <header className="page-header">
        <div className="page-header-gradient"></div>
        <div className="container">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Portfolio
          </motion.span>
          <motion.h1
            className="page-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Nos réalisations
          </motion.h1>
          <motion.p
            className="page-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Découvrez nos projets les plus récents et laissez-vous inspirer par notre créativité.
          </motion.p>
          <motion.nav
            className="breadcrumbs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link to="/">Accueil</Link>
            <span>/</span>
            <span className="current">Portfolio</span>
          </motion.nav>
        </div>
      </header>

      {/* Portfolio Section */}
      <section className="section">
        <div className="container">
          {/* Filters */}
          <motion.div
            className="portfolio-filters"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div className="portfolio-page-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  className="portfolio-page-item"
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -10 }}
                >
                  <div className="portfolio-page-image" style={{ background: project.color }}></div>
                  <div className="portfolio-page-overlay">
                    <span className="portfolio-page-category">{project.category}</span>
                    <h3 className="portfolio-page-title">{project.title}</h3>
                    <p className="portfolio-page-description">{project.description}</p>
                    <button className="portfolio-page-link">
                      Voir le projet
                      <ArrowUpRight size={20} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTA
        title="Vous avez un projet en tête ?"
        description="Discutons ensemble de vos idées et créons quelque chose d'exceptionnel."
        buttonText="Démarrer un projet"
      />
    </>
  );
};

export default Portfolio;
