import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import './PortfolioPreview.css';

const projects = [
  {
    id: 1,
    title: 'E-commerce Mode',
    category: 'Site Web',
    color: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  },
  {
    id: 2,
    title: 'App Fitness',
    category: 'Application Mobile',
    color: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
  },
  {
    id: 3,
    title: 'Identité Visuelle Startup',
    category: 'Branding',
    color: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const PortfolioPreview = () => {
  return (
    <section className="section" id="portfolio-preview">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">Nos dernières réalisations</h2>
          <p className="section-description">
            Découvrez une sélection de nos projets récents qui illustrent notre expertise et notre créativité.
          </p>
        </motion.div>

        <motion.div
          className="portfolio-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div
              className="portfolio-item"
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="portfolio-image" style={{ background: project.color }}></div>
              <div className="portfolio-overlay">
                <span className="portfolio-category">{project.category}</span>
                <h3 className="portfolio-title">{project.title}</h3>
                <Link to="/portfolio" className="portfolio-link">
                  Voir le projet
                  <ArrowUpRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="portfolio-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/portfolio" className="btn btn-secondary">
            Voir tous les projets
            <ArrowRight className="btn-icon" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioPreview;
