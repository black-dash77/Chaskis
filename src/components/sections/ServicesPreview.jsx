import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Monitor,
  DeviceMobile,
  Globe,
  PencilSimple,
  ShoppingCart,
  Wrench,
  ArrowRight
} from '@phosphor-icons/react';
import './ServicesPreview.css';

const services = [
  {
    icon: Monitor,
    title: 'Création de sites web',
    description: 'Sites vitrines, e-commerce ou applications web sur mesure. Design moderne et performances optimales.',
  },
  {
    icon: DeviceMobile,
    title: 'Applications mobiles',
    description: 'Applications iOS et Android natives ou hybrides. Expérience utilisateur intuitive et fluide.',
  },
  {
    icon: Globe,
    title: 'Stratégie digitale',
    description: 'SEO, marketing digital et gestion de réseaux sociaux. Augmentez votre visibilité en ligne.',
  },
  {
    icon: PencilSimple,
    title: 'Design UI/UX',
    description: 'Interfaces utilisateur modernes et expériences utilisateur optimisées pour convertir vos visiteurs.',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce',
    description: 'Boutiques en ligne performantes avec gestion de stocks, paiements sécurisés et analytics.',
  },
  {
    icon: Wrench,
    title: 'Maintenance & Support',
    description: 'Maintenance technique, mises à jour de sécurité et support réactif pour votre tranquillité.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

const ServicesPreview = () => {
  return (
    <section className="section" id="services-preview">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Nos Services</span>
          <h2 className="section-title">Des solutions digitales complètes</h2>
          <p className="section-description">
            De la conception à la réalisation, nous vous accompagnons dans tous vos projets digitaux.
          </p>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              className="service-card"
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="service-card-content">
                <div className="service-icon">
                  <service.icon size={32} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <Link to="/services" className="service-link">
                  En savoir plus
                  <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;
